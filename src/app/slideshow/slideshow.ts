import { Component } from '@angular/core';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-slideshow',
  imports: [
    RouterLink
  ],
  templateUrl: './slideshow.html',
  styleUrl: './slideshow.scss',
})
export class Slideshow {

  private readonly fileId = '1YcDE1n1xWI_OewPvcP64RlCVxInYPDKE';

  // Google Drive "preview" embed URL (+ autoplay)
  readonly previewUrl: SafeResourceUrl;

  // Direct download URL
  readonly downloadUrl: string;

  constructor(private sanitizer: DomSanitizer) {
    const rawPreview = `https://maryannvideo.blob.core.windows.net/slideshow/Mary%20Ann%20Carollo%20Crocker.mp4?sp=r&st=2025-12-17T03:08:21Z&se=2027-01-02T11:23:21Z&spr=https&sv=2024-11-04&sr=b&sig=FSIH809f3M1CmPt2q0MjrEj2FeUE3vbtxNCatCiJM3o%3D`;
    this.previewUrl = this.sanitizer.bypassSecurityTrustResourceUrl(rawPreview);

    this.downloadUrl = `https://maryannvideo.blob.core.windows.net/slideshow/Mary%20Ann%20Carollo%20Crocker.mp4?sp=r&st=2025-12-17T03:08:21Z&se=2027-01-02T11:23:21Z&spr=https&sv=2024-11-04&sr=b&sig=FSIH809f3M1CmPt2q0MjrEj2FeUE3vbtxNCatCiJM3o%3D`;
  }
}
