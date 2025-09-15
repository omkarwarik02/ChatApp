import { Injectable
} from '@angular/core';
import { Subject,Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WebsocketService {
  private websocket!: WebSocket;
  private messages: Subject<any> = new Subject();

  constructor() {
    // Connect to backend WebSocket server
    this.connect();
  }

  private connect(){
    this.websocket = new WebSocket('ws://localhost:3333');

    this.websocket.onmessage = (event)=>{
      this.messages.next(JSON.parse(event.data));

    };
    this.websocket.onerror = (error) => {
      console.error("Websocket errror:", error);
    }
    this.websocket.onclose = () =>{
      console.log("Websocket connection closded")
    };
  }
  sendMessage(message: any){
    if (this.websocket.readyState === WebSocket.OPEN) {
      this.websocket.send(JSON.stringify(message));
  }
}

  
  getMessages(): Observable<any> {
    return this.messages.asObservable();


}
}
