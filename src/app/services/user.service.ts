import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/user';

  private userSubject = new BehaviorSubject<any>(null);
  
  private getHeaders(): HttpHeaders {
    return new HttpHeaders().set('x-auth-token', localStorage.getItem('token') || '');
  }

  getUserProfile(forceRefresh = false): Observable<any> {
    const currentData = this.userSubject.value;
    if (currentData && !forceRefresh) {
      return of(currentData); 
    }
    return this.http.get<any>(this.apiUrl, { headers: this.getHeaders() }).pipe(
      tap(data => this.userSubject.next(data))
    );
  }

  postTransaction(payload: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/transaction`, payload, { headers: this.getHeaders() }).pipe(
      tap(updatedUser => this.userSubject.next(updatedUser))
    );
  }

  updateAvatar(avatarBase64: string): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/avatar`, { avatar: avatarBase64 }, { headers: this.getHeaders() }).pipe(
      tap(() => {
        const currentUser = this.userSubject.value;
        if (currentUser) {
          currentUser.avatar = avatarBase64;
          this.userSubject.next(currentUser);
        }
      })
    );
  }

  updateProfile(payload: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/update`, payload, { headers: this.getHeaders() }).pipe(
      tap((res: any) => {
        if (res.user) {
          const currentUser = this.userSubject.value;
          this.userSubject.next({ ...currentUser, ...res.user });
        }
      })
    );
  }

  // --- NEW: Notifications ---
  getNotifications(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/notifications`, { headers: this.getHeaders() });
  }

  clearNotifications(): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/notifications`, { headers: this.getHeaders() });
  }
}