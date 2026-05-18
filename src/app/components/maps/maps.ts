import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GoogleMap, GoogleMapsModule } from '@angular/google-maps';
import { IBuilding } from '../../api/types/building-model.types';
import { environment } from '../../../environments/environment';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ReviewForm } from '../review-form/review-form';

@Component({
  selector: 'app-maps',
  standalone: true,
  imports: [GoogleMapsModule, CommonModule, ReactiveFormsModule, MatButtonModule, MatDialogModule],
  templateUrl: './maps.html',
  styleUrl: './maps.scss',
})
export class Maps implements AfterViewInit {
  @ViewChild('searchBox') searchBox!: ElementRef<HTMLInputElement>;

  fb = inject(FormBuilder);
  zone = inject(NgZone);
  cdr = inject(ChangeDetectorRef);
  readonly #destroy = inject(DestroyRef);
  readonly dialog = inject(MatDialog);
  apiKey = environment.API_KEY;

  searchForm = this.fb.group({
    address: [''],
    latitude: [null as number | null],
    longitude: [null as number | null],
  });

  center: google.maps.LatLngLiteral = { lat: 40.7128, lng: -74.0060 };
  zoom = 12;
  markerPosition: google.maps.LatLngLiteral = { lat: 40.7128, lng: -74.0060 };

  // state variable 
  selectedBuilding: IBuilding | null = null;

  // show raw value ( while testing )
  selectedPlace: google.maps.places.PlaceResult | null = null;

  @ViewChild('streetViewContainer') streetViewContainer!: ElementRef<HTMLDivElement>;

  streetViewPanorama!: google.maps.StreetViewPanorama;

  @ViewChild(GoogleMap) mapComponent!: GoogleMap;

  streetViewPreviewUrl: string | null = null;

  // dialog 
  dialogRef = inject(MatDialog);

  follow = signal(false); 

  followBuilding(): void {
   
    if(this.follow()){
      console.log('Unfollowing building');
      return this.follow.set(false);
    } else {
      console.log(`following building`)
      return this.follow.set(true);
    }
   
  }

handlePlaceSelection(place: google.maps.places.PlaceResult): void {
  // updated selected place
  this.selectedPlace = place;

  // updated location 
  const location = place.geometry?.location;

  // if no value. return early 
  if (!place.place_id || !place.formatted_address || !location) {
    return;
  }

  // updating building state with new value from google places api
  this.selectedBuilding = {
    googlePlaceId: place.place_id,
    name: place.name ?? place.formatted_address.split(',')[0],
    address: place.formatted_address,
    lat: location.lat(),
    lng: location.lng(),
  };

  console.log('My app object:', this.selectedBuilding);
}

  ngAfterViewInit(): void {
    // google maps auto complete setup
    const autoComplete = new google.maps.places.Autocomplete(
      this.searchBox.nativeElement,
      {
        fields: ['place_id', 'geometry', 'formatted_address', 'name'],
        types: ['address'],
      }
    );

    autoComplete.addListener('place_changed', () => {
      const place = autoComplete.getPlace();
      this.handlePlaceSelection(place);
      this.cdr.detectChanges();

      if (!place.geometry || !place.geometry.location) {
        console.error('No geometry found for the selected place.');
        return;
      }

      const lat = place.geometry.location.lat();
      const lng = place.geometry.location.lng();

   this.zone.run(() => {
  this.center = { lat, lng };
  this.markerPosition = { lat, lng };
  this.zoom = 17;

  this.searchForm.patchValue({
    address: place.formatted_address || place.name || '',
    latitude: lat,
    longitude: lng,
  });

  this.updateStreetViewPreview(lat, lng);

        this.cdr.detectChanges();

        
      });
    });
  }

showStreetView(): void {
  if (!this.selectedBuilding || !this.mapComponent?.googleMap) {
    return;
  }

  const streetViewService = new google.maps.StreetViewService();

  streetViewService.getPanorama(
    {
      location: {
        lat: this.selectedBuilding.lat,
        lng: this.selectedBuilding.lng,
      },
      radius: 50,
    },
    (data, status) => {
      this.zone.run(() => {
        if (status !== google.maps.StreetViewStatus.OK || !data?.location?.latLng) {
          console.log('No Street View available for this location.');
          return;
        }

        const map = this.mapComponent.googleMap!;
        const panorama = map.getStreetView();

        panorama.setPosition(data.location.latLng);
        panorama.setPov({
          heading: 34,
          pitch: 10,
        });
        panorama.setVisible(true);
      });
    }
  );
}


private updateStreetViewPreview(lat: number, lng: number): void {
  
  this.streetViewPreviewUrl =
    `https://maps.googleapis.com/maps/api/streetview` +
    `?size=400x200` +
    `&location=${lat},${lng}` +
    `&fov=90` +
    `&heading=0` +
    `&pitch=0` +
    `&key=${this.apiKey}`;
}

openStreetView(): void {
  if (!this.selectedBuilding) return;

  const streetViewService = new google.maps.StreetViewService();

  streetViewService.getPanorama(
    {
      location: {
        lat: this.selectedBuilding.lat,
        lng: this.selectedBuilding.lng,
      },
      radius: 50,
    },
    (data, status) => {
      if (status !== google.maps.StreetViewStatus.OK || !data?.location?.latLng) {
        console.log('No Street View available');
        return;
      }

      // later: connect this to GoogleMap.getStreetView() or a modal/side panel
      console.log('Open full street view here', data.location.latLng);
    }
  );
}

openReviewModal(): void {

  const data = {
    title: `Review for ${this.selectedBuilding?.name}`,
    
  }

this.dialogRef.open(ReviewForm, {
  panelClass: 'modern-review-dialog',
  width: '640px',
  
});


}

closeReviewModal(): void {
  this.dialogRef.closeAll();
}

openDetailsPanel(): void {
}


}

