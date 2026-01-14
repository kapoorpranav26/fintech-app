import { Component, ViewChild, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { RouterLink } from '@angular/router';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './stats.html',
  styleUrls: ['./stats.scss']
})
export class StatsComponent implements OnInit {
  @ViewChild(BaseChartDirective) chart: BaseChartDirective | undefined;
  
  private userService = inject(UserService);
  private cdr = inject(ChangeDetectorRef); // <--- INJECT THIS TO FIX THE DELAY

  // --- UI State ---
  isLoading = true;
  showDatePicker = false;
  
  // Date State
  currentDate = new Date(); // Javascript Date object for easier math
  currentDateStr = ''; // String for display (e.g. "January 2026")
  availableMonths: string[] = [];

  activeTab: 'income' | 'outcome' = 'income';
  totalAmount: number = 0;

  // --- Real Data Containers ---
  allTransactions: any[] = []; // Store ALL data here
  incomeList: any[] = [];
  outcomeList: any[] = [];
  currentList: any[] = [];

  // --- Chart Configuration ---
  public doughnutChartType: 'doughnut' = 'doughnut';
  readonly chartColors = ['#2D1B69', '#FFD1E3', '#A78BFA', '#1F1D2B'];

  public doughnutChartData: ChartData<'doughnut'> = {
    labels: [],
    datasets: [{ 
      data: [],
      backgroundColor: this.chartColors,
      borderWidth: 0,
      hoverOffset: 4
    }]
  };

  public chartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '75%', 
    plugins: { legend: { display: false }, tooltip: { enabled: true } }
  };

  // --- Overview Stats (Mocked) ---
  overviewStats = [
    { label: 'Avg. Daily', value: '$145', icon: 'ph-trend-up', color: '#E8EAF6', text: '#3F51B5' },
    // { label: 'Saved', value: '$4,200', icon: 'ph-piggy-bank', color: '#FFF0F5', text: '#FF69B4' },
    // { label: 'Pending', value: '$350', icon: 'ph-clock', color: '#FFF8E1', text: '#F79E1B' }
  ];

  ngOnInit() {
    this.generateMonthList();
    this.loadRealData();
  }

  generateMonthList() {
    // Generate the last 6 months for the dropdown
    const options: any = { month: 'long', year: 'numeric' };
    this.currentDateStr = this.currentDate.toLocaleDateString('en-US', options);
    
    this.availableMonths = [];
    for (let i = 0; i < 6; i++) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      this.availableMonths.push(d.toLocaleDateString('en-US', options));
    }
  }

  loadRealData() {
    this.isLoading = true;
    this.userService.getUserProfile().subscribe({
      next: (user) => {
        // 1. Store all transactions
        this.allTransactions = user.transactions || [];
        
        // 2. Process them (filter by current date)
        this.processTransactions();
        
        // 3. Stop Loading & FORCE UPDATE
        this.isLoading = false;
        this.cdr.detectChanges(); // <--- Forces the UI to paint immediately
      },
      error: (err) => {
        console.error('Stats Error:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  processTransactions() {
    // Filter transactions by the selected month string (e.g., "January 2026")
    const filteredTxns = this.allTransactions.filter(txn => {
      const txnDate = new Date(txn.createdAt); // Ensure backend sends 'createdAt'
      const txnMonthStr = txnDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      return txnMonthStr === this.currentDateStr;
    });

    // Reset Maps
    const incomeMap = new Map<string, number>();
    const outcomeMap = new Map<string, number>();
    let totalIncome = 0;
    let totalOutcome = 0;

    filteredTxns.forEach(txn => {
      const amt = parseFloat(txn.amount);
      const name = txn.name || 'Unknown';

      if (amt > 0) {
        incomeMap.set(name, (incomeMap.get(name) || 0) + amt);
        totalIncome += amt;
      } else {
        const absAmt = Math.abs(amt);
        outcomeMap.set(name, (outcomeMap.get(name) || 0) + absAmt);
        totalOutcome += absAmt;
      }
    });

    this.incomeList = this.mapToArray(incomeMap, totalIncome);
    this.outcomeList = this.mapToArray(outcomeMap, totalOutcome);

    // Refresh the current view
    this.switchTab(this.activeTab);
  }

  mapToArray(map: Map<string, number>, total: number): any[] {
    const arr = Array.from(map, ([name, amount], index) => {
      const colorIndex = index % this.chartColors.length; 
      return {
        name,
        amount,
        percent: total > 0 ? Math.round((amount / total) * 100) : 0,
        tagColor: this.chartColors[colorIndex], 
        color: this.getLightColor(colorIndex) 
      };
    });
    return arr.sort((a, b) => b.amount - a.amount);
  }

  getLightColor(index: number): string {
    const lightColors = ['#F2EFFF', '#FFF0F5', '#F3E5F5', '#E8EAF6'];
    return lightColors[index % lightColors.length];
  }

  switchTab(tab: 'income' | 'outcome') {
    this.activeTab = tab;
    this.currentList = (tab === 'income') ? this.incomeList : this.outcomeList;

    this.totalAmount = this.currentList.reduce((acc, item) => acc + item.amount, 0);

    // Update Chart
    const dataValues = this.currentList.map(item => item.amount);
    
    // Create new array references to ensure Chart.js detects changes
    this.doughnutChartData = {
      ...this.doughnutChartData,
      datasets: [{
        ...this.doughnutChartData.datasets[0],
        data: dataValues,
        backgroundColor: this.chartColors
      }]
    };
    
    // Force chart update if it exists
    if (this.chart) {
        this.chart.update();
    }
  }

  toggleDatePicker() { this.showDatePicker = !this.showDatePicker; }

  selectMonth(month: string) {
    this.currentDateStr = month;
    this.showDatePicker = false;
    this.processTransactions(); // Re-filter data when date changes
    this.cdr.detectChanges();
  }
}