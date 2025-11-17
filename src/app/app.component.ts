import { AfterViewInit, Component, Inject, ViewChild } from '@angular/core';
import { basicSetup, minimalSetup } from 'codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { Compartment, EditorState, Extension } from '@codemirror/state';
import { EditorView } from '@codemirror/view';
import {
  syntaxHighlighting,
  defaultHighlightStyle,
} from '@codemirror/language';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements AfterViewInit {
  title = 'component-overview';

  @ViewChild('myeditor') myEditor: any;

  constructor(@Inject(DOCUMENT) private document: Document) {}

  ngAfterViewInit(): void {
    let myEditorElement = this.myEditor.nativeElement;

    let state!: EditorState;
    try {
      state = EditorState.create({
        doc: 'console.log("hello")',
        extensions: [basicSetup, javascript()],
      });
    } catch (e) {
      //Please make sure install codemirror@6.0.1
      //If your command was npm install codemirror, will installed 6.65.1(whatever)
      //You will be here.
      console.error(e);
    }

    //console.log(state);

    let view = new EditorView({
      state,
      parent: myEditorElement,
      extensions: [basicSetup, javascript()],
    });
  }
}
