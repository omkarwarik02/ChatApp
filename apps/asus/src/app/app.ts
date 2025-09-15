import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { WebsocketService } from './websocket.service';


@Component({
  imports: [RouterModule, CommonModule,FormsModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  protected title = 'asus';

  messages: any[] =[];
  newMessage = '';

   websocketService:WebsocketService = inject(WebsocketService)

  ngOnInit(): void {
      this.websocketService.getMessages().subscribe((message)=>{
        this.messages.push(message);
      })
  }
   sendMessage() {
    if (this.newMessage.trim()) {
      this.websocketService.sendMessage({ text: this.newMessage });
      this.newMessage = '';
    }
  }
  
}
