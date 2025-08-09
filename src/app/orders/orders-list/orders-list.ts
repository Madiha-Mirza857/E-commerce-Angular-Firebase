import { Component } from '@angular/core';
import { OrderService } from '../order-service';
import { DisplayOrder } from '../interfaces/displayOrder';
import { NgFor, NgIf } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdminHeader } from '../../shared/admin-header/admin-header';

@Component({
  selector: 'app-orders-list',
  imports: [NgFor,NgIf,RouterLink,AdminHeader],
  templateUrl: './orders-list.html',
  styleUrl: './orders-list.css'
})
export class OrdersList {
  orders: DisplayOrder[] = [];

  constructor(
    private orderService: OrderService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {

    this.loadOrders();
  }

  onStatusChange(id: string, event: Event) {
    const status = (event.target as HTMLSelectElement).value;
    console.log(status);

    this.orderService.updateStatus(id, status);
    this.loadOrders();
  }

  private loadOrders() {
    this.orderService.fetchData().then((orders) => {
      this.orders = orders.map(order => ({
        id: order.id,
        user: order.user,
        items: order.products,
        status: order.status,
        date: new Date(order.date.seconds * 1000)
      }));

      this.cd.detectChanges();
      console.log(this.orders);
    });
  }
  removeOrder(id:string){
    alert('Are you sure you want to delete this order?');
    this.orderService.removeOrder(id);
    this.loadOrders();
    this.cd.detectChanges();

  }
}
