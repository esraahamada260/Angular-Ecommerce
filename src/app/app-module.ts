import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
// 1. السطر ده لازم يتضاف عشان الـ API يشتغل
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { ProductList } from './components/product-list/product-list';
import { ProductDetail } from './components/product-detail/product-detail';
import { Cart } from './components/cart/cart';
import { Orders } from './components/orders/orders';
import { Profile } from './components/profile/profile';
import { NotFound } from './components/not-found/not-found';
import { Navbar } from './components/navbar/navbar';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AuthInterceptor } from './interceptors/auth-interceptor';
import { Footer } from './components/footer/footer';
import { Home } from './components/home/home';

@NgModule({
  declarations: [
    App,
    Login,
    Register,
    ProductList,
    ProductDetail,
    Cart,
    Orders,
    Profile,
    NotFound,
    Navbar,
    Footer,
    Home,
  ],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, FormsModule, ReactiveFormsModule],
  providers: [
    // 4. تأكدي إن الـ useClass مكتوبة صح AuthInterceptor
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
  ],
  bootstrap: [App],
})
export class AppModule {}
