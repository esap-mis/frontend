import { Injectable, inject, ComponentRef, Type } from '@angular/core';
import {
  Overlay,
  OverlayRef,
  PositionStrategy,
  ScrollStrategy,
} from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';

export interface ModalConfig {
  data?: unknown;
  hasBackdrop?: boolean;
  backdropClass?: string;
  panelClass?: string;
  width?: string;
  minWidth?: string;
  maxWidth?: string;
}

@Injectable({ providedIn: 'root' })
export class ModalService {
  private overlay = inject(Overlay);

  open<T, D = unknown>(component: Type<T>, config: ModalConfig = {}): OverlayRef {
    const positionStrategy = this.overlay.position().global().centerHorizontally().centerVertically();
    const scrollStrategy = this.overlay.scrollStrategies.block();

    const overlayRef = this.overlay.create({
      positionStrategy,
      scrollStrategy,
      hasBackdrop: config.hasBackdrop !== false,
      backdropClass: config.backdropClass ?? 'cdk-overlay-dark-backdrop',
      panelClass: config.panelClass ?? 'esap-modal-panel',
      width: config.width,
      minWidth: config.minWidth,
      maxWidth: config.maxWidth,
    });

    const portal = new ComponentPortal(component);
    const componentRef = overlayRef.attach(portal) as ComponentRef<T>;
    const instance = componentRef.instance as any;

    const close = () => overlayRef.dispose();

    instance.data = { ...(config.data ?? {}), close };
    if (instance && 'setOverlayRef' in instance) {
      instance.setOverlayRef(overlayRef);
    }

    overlayRef.backdropClick().subscribe(() => {
      overlayRef.dispose();
    });

    return overlayRef;
  }

  close(overlayRef: OverlayRef): void {
    overlayRef.dispose();
  }
}
