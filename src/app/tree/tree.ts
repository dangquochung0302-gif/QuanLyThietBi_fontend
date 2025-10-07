import { Component } from '@angular/core';
import { TreeModule } from 'primeng/tree';
import { TreeNode } from 'primeng/api';

@Component({
  selector: 'app-tree',
  standalone: true,
  imports: [TreeModule],
  templateUrl: './tree.html',
  styleUrls: ['./tree.css']
})

export class Tree {
  selectedFile: TreeNode | null = null;
  files: TreeNode[] = [];

  constructor() {
    this.files = [
      {
        label: 'Tổng công ty',
        expanded: true,
        children: [
          {
            label: 'Công ty điện lực An Giang',
            expanded: false,
            children: [
              {
                label: 'Đội quản lý điện A',
                expanded: false,
                children: [
                  {label: 'TBA'},
                  {label: 'TBA'}
                ]
              },
              {
                label: 'Đội quản lý điện B',
                expanded: false,
                children: [
                  {label: 'TBA'},
                  {label: 'TBA'}
                ]
              }
            ]
          },


          {
            label: 'Công ty điện lực Tây Ninh',
            expanded: false,
            children: [
              {
                label: 'Đội quản lý điện A',
                expanded: false,
                children: [
                  {label: 'TBA'},
                  {label: 'TBA'}
                ]
              },
              {
                label: 'Đội quản lý điện B',
                expanded: false,
                children: [
                  {label: 'TBA'},
                  {label: 'TBA'}
                ]
              }
            ]
          }
        ]
      },
    ];
  }}


