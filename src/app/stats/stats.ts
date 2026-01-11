import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule, RouterLink, BaseChartDirective],
  templateUrl: './stats.html',
  styleUrls: ['./stats.scss']
})
export class StatsComponent {
  @ViewChild(BaseChartDirective) chart: BaseChartDirective | undefined;

  // --- 1. Date Selector Logic ---
  showDatePicker = false;
  currentDate = 'May 2024';
  availableMonths = ['May 2024', 'Apr 2024', 'Mar 2024', 'Feb 2024'];

  toggleDatePicker() {
    this.showDatePicker = !this.showDatePicker;
  }

  selectMonth(month: string) {
    this.currentDate = month;
    this.showDatePicker = false;
    // In a real app, you would fetch new data here based on the month
  }

  // --- 2. Tab Logic ---
  activeTab: 'income' | 'outcome' = 'income';

  // --- 3. Chart Configuration ---
  public doughnutChartType: 'doughnut' = 'doughnut';

  incomeData = [10086, 3631, 3429, 3025];
  outcomeData = [4500, 1200, 800, 3200]; 

  public doughnutChartData: ChartData<'doughnut'> = {
    labels: ['Salary', 'Passive', 'Freelance', 'Business'],
    datasets: [{ 
      data: this.incomeData,
      backgroundColor: ['#2D1B69', '#FFD1E3', '#A78BFA', '#1F1D2B'],
      borderWidth: 0,
      hoverOffset: 6
    }]
  };

  public chartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '75%', 
    plugins: { legend: { display: false }, tooltip: { enabled: true } }
  };

  // --- 4. Breakdown Lists ---
  incomeList = [
    { name: 'Monthly Salary', amount: 10086.50, percent: 50, color: '#F2EFFF', tagColor: '#2D1B69' },
    { name: 'Passive Income', amount: 3631.14, percent: 18, color: '#FFF0F5', tagColor: '#FF69B4' },
    { name: 'Freelance', amount: 3429.41, percent: 17, color: '#F3E5F5', tagColor: '#9C27B0' },
    { name: 'Side Business', amount: 3025.95, percent: 15, color: '#E8EAF6', tagColor: '#3F51B5' },
  ];

  outcomeList = [
    { name: 'Rent', amount: 4500.00, percent: 40, color: '#FFEBEB', tagColor: '#FF0000' },
    { name: 'Groceries', amount: 1200.00, percent: 15, color: '#FFF8E1', tagColor: '#FFC107' },
    { name: 'Transport', amount: 800.00, percent: 8, color: '#E3F2FD', tagColor: '#2196F3' },
    { name: 'Shopping', amount: 3200.00, percent: 37, color: '#F3E5F5', tagColor: '#9C27B0' },
  ];

  currentList = this.incomeList;

  // --- 5. New Overview Data (Replaces White Lines) ---
  overviewStats = [
    { label: 'Avg. Daily', value: '$145', icon: 'ph-trend-up', color: '#E8EAF6', text: '#3F51B5' },
    { label: 'Saved', value: '$4,200', icon: 'ph-piggy-bank', color: '#FFF0F5', text: '#FF69B4' },
    { label: 'Pending', value: '$350', icon: 'ph-clock', color: '#FFF8E1', text: '#F79E1B' }
  ];

  switchTab(tab: 'income' | 'outcome') {
    this.activeTab = tab;
    
    if (tab === 'income') {
      this.doughnutChartData.datasets[0].data = this.incomeData;
      this.currentList = this.incomeList;
    } else {
      this.doughnutChartData.datasets[0].data = this.outcomeData;
      this.currentList = this.outcomeList;
    }

    this.chart?.update();
  }
}