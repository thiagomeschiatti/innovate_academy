import { Component, OnInit } from '@angular/core';
import { io } from "socket.io-client";


@Component({
  selector: 'app-screen',
  templateUrl: './screen.component.html',
  styleUrls: ['./screen.component.scss']
})
export class ScreenComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}

const socket = io("http://localhost:3000");

socket.on("playlist-update", (data) => {
  console.log("Nova playlist recebida", data);
  // atualizar tela
});
