import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { InscripcionModal } from '../inscripcion-modal/inscripcion-modal';

const GRABACION_TALLER_1 = 'https://drive.google.com/file/d/18vzsd6LM0omk6wjiq-nDaEBn1EJhvwng';

@Component({
  selector: 'app-taller-detail',
  imports: [CommonModule, RouterLink, InscripcionModal],
  templateUrl: './taller-detail.html',
  styleUrl: './taller-detail.scss',
})
export class TallerDetail implements OnInit {
  private route = inject(ActivatedRoute);
  tallerId = 0;
  inscripcionOpen = false;

  // URL fija y propia: es seguro marcarla como confiable para el iframe
  grabacionEmbedUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(`${GRABACION_TALLER_1}/preview`);
  grabacionUrl = `${GRABACION_TALLER_1}/view`;

  ngOnInit() {
    this.tallerId = Number(this.route.snapshot.paramMap.get('id'));
  }
}
