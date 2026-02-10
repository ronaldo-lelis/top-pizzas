import { Component, ElementRef, Inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { PizzaService } from 'src/app/services/pizza.service';

@Component({
  selector: 'pizza-create',
  templateUrl: './pizza-create.component.html',
  styleUrls: ['./pizza-create.component.scss']
})

export class ModalCreateComponent implements OnInit {

  file!: File;
  selectedFile: any;
  uploadProgress: number = 0;
  uploadSuccess: boolean = false;
  uploadError: string = '';
  @ViewChild('fileInput', { static: false }) fileInput!: ElementRef;

  form: FormGroup = this.formBuilder.group({
    nome: [''],
    image: [null],
    tipo: [''],
    descricao: [''],
    ingredientes: [''],
    tamanho: [''],
    preco: [null]
  });

  constructor(
    private formBuilder: FormBuilder,
    private service: PizzaService,
    public dialogRef: MatDialogRef<ModalCreateComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) { }

  ngOnInit(): void {
    console.log('data: ', this.data);
    if(this.data) {
      this.form.patchValue(this.data);
      this.selectedFile = {
        src: this.data.image, // URL ou base64 que vem da API
        file: null // Importante: não estamos reupando a imagem antiga
      };
    } 
  }

  getTextButton() {
    return !this.data ? 'Salvar' : 'Editar';
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      this.selectedFile = { src: reader.result, file: file };
    };
    reader.readAsDataURL(file);
  }

  uploadFile() {
  const formData = new FormData();

  // Adiciona os campos do formulário no formData
  Object.keys(this.form.value).forEach(key => {
    // Evita incluir o campo 'image' redundante
    if (key !== 'image' && this.form.value[key] !== null) {
      formData.append(key, this.form.value[key]);
    }
  });

  // Adiciona a imagem
  if (this.selectedFile && this.selectedFile.file) {
    formData.append('file', this.selectedFile.file, this.selectedFile.file.name);
  }

  console.log('formData:', formData);

  const observable = this.data?.id
    ? this.service.updatePizza(this.data.id, formData)
    : this.service.createPizza(formData);

  observable.subscribe(
    (event: any) => {
      if (event.type === 'uploadProgress') {
        this.uploadProgress = Math.round((event.loaded / event.total) * 100);
      } else if (event.type === 'response' || event instanceof Object) {
        this.uploadSuccess = true;
        this.uploadProgress = 0;
        this.fileInput.nativeElement.value = ''; // Limpa o input
        this.selectedFile = null;
        this.form.reset(); // Limpa o formulário
        this.uploadSuccess = false;
        this.uploadProgress = 0;
        this.uploadError = '';
        this.dialogRef.close(); // Fecha modal após sucesso
      }
    },
    (error: any) => {
      this.uploadError = 'Erro ao fazer upload: ' + error.message;
      this.uploadProgress = 0;
    }
  );
  this.dialogRef.close();
}



  
  

}
