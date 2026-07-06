/**
 * The main idea and some parts of the code (e.g. drawing variable width Bézier curve) are taken from:
 * http://corner.squareup.com/2012/07/smoother-signatures.html
 *
 * Implementation of interpolation using cubic Bézier curves is taken from:
 * https://web.archive.org/web/20160323213433/http://www.benknowscode.com/2012/09/path-interpolation-using-cubic-bezier_9742.html
 *
 * Algorithm for approximated length of a Bézier curve is taken from:
 * http://www.lemoda.net/maths/bezier-length/index.html
 */

import { Bezier } from './bezier.js';
import { BasicPoint, Point } from './point.js';
import { SignatureEventTarget } from './signature_event_target.js';
import { throttle } from './throttle.js';

export { BasicPoint } from './point.js';

export interface SignatureEvent {
  event: MouseEvent | TouchEvent | PointerEvent;
  type: string;
  x: number;
  y: number;
  pressure: number;
}

export interface FromDataOptions {
  clear?: boolean;
}

export interface FromDataUrlOptions {
  ratio?: number;
  width?: number;
  height?: number;
  xOffset?: number;
  yOffset?: number;
}

export interface ToSVGOptions {
  includeBackgroundColor?: boolean;
  includeDataUrl?: boolean;
}

export interface PointGroupOptions {
  dotSize: number;
  minWidth: number;
  maxWidth: number;
  penColor: string;
  velocityFilterWeight: number;
  /**
   * This is the globalCompositeOperation for the line.
   * *default: 'source-over'*
   * @see https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/globalCompositeOperation
   */
  compositeOperation: GlobalCompositeOperation;
}

export interface Options extends Partial<PointGroupOptions> {
  minDistance?: number;
  backgroundColor?: string;
  throttle?: number;
  canvasContextOptions?: CanvasRenderingContext2DSettings;
}

export interface PointGroup extends PointGroupOptions {
  points: BasicPoint[];
}

export default class SignaturePad extends SignatureEventTarget {
  // Public stuff
  public dotSize: number;
  public minWidth: number;
  public maxWidth: number;
  public penColor: string;
  public minDistance: number;
  public velocityFilterWeight: number;
  public compositeOperation: GlobalCompositeOperation;
  public backgroundColor: string;
  public throttle: number;
  public canvasContextOptions: CanvasRenderingContext2DSettings;

  // Private stuff
  /* tslint:disable: variable-name */
  private _ctx: CanvasRenderingContext2D;
  private _drawingStroke = false;
  private _isEmpty = true;
  private _dataUrl: string | undefined;
  private _dataUrlOptions: FromDataUrlOptions | undefined;
  private _lastPoints: Point[] = []; // Stores up to 4 most recent points; used to generate a new curve
  private _data: PointGroup[] = []; // Stores all points in groups (one group per line or dot)
  private _lastVelocity = 0;
  private _lastWidth = 0;
  private _strokeMoveUpdate: (event: SignatureEvent) => void;
  private _strokePointerId: number | undefined;
  /* tslint:enable: variable-name */

  constructor(
    private canvas: HTMLCanvasElement,
    options: Options = {},
  ) {
      throw new Error("STUB");
  }

  public clear(): void {
      throw new Error("STUB");
  }

  public redraw(): void {
      throw new Error("STUB");
  }

  public fromDataURL(
    dataUrl: string,
    options: FromDataUrlOptions = {},
  ): Promise<void> {
      throw new Error("STUB");
  }

  public toDataURL(
    type: 'image/svg+xml',
    encoderOptions?: ToSVGOptions,
  ): string;
  public toDataURL(type?: string, encoderOptions?: number): string;
  public toDataURL(
    type = 'image/png',
    encoderOptions?: number | ToSVGOptions | undefined,
  ): string {
      throw new Error("STUB");
  }

  public on(): void {
      throw new Error("STUB");
  }

  public off(): void {
      throw new Error("STUB");
  }

  private _getListenerFunctions() {
      throw new Error("STUB");
  }

  private _removeMoveUpEventListeners(): void {
      throw new Error("STUB");
  }

  public isEmpty(): boolean {
      throw new Error("STUB");
  }

  public fromData(
    pointGroups: PointGroup[],
    { clear = true }: FromDataOptions = {},
  ): void {
      throw new Error("STUB");
  }

  public toData(): PointGroup[] {
      throw new Error("STUB");
  }

  private _isLeftButtonPressed(event: MouseEvent, only?: boolean): boolean {
      throw new Error("STUB");
  }
  private _pointerEventToSignatureEvent(
    event: MouseEvent | PointerEvent,
  ): SignatureEvent {
      throw new Error("STUB");
  }

  private _touchEventToSignatureEvent(event: TouchEvent): SignatureEvent {
      throw new Error("STUB");
  }

  // Event handlers
  private _handleMouseDown(event: MouseEvent): void {
      throw new Error("STUB");
  }

  private _handleMouseMove(event: MouseEvent): void {
      throw new Error("STUB");
  }

  private _handleMouseUp(event: MouseEvent): void {
      throw new Error("STUB");
  }

  private _handleTouchStart(event: TouchEvent): void {
      throw new Error("STUB");
  }

  private _handleTouchMove(event: TouchEvent): void {
      throw new Error("STUB");
  }

  private _handleTouchEnd(event: TouchEvent): void {
      throw new Error("STUB");
  }

  private _handlePointerCancel(event: PointerEvent): void {
      throw new Error("STUB");
  }

  private _handleTouchCancel(event: TouchEvent): void {
      throw new Error("STUB");
  }

  private _getPointerId(event: PointerEvent) {
      throw new Error("STUB");
  }

  private _allowPointerId(
    event: PointerEvent,
    allowUndefined = false,
  ): boolean {
      throw new Error("STUB");
  }

  private _handlePointerDown(event: PointerEvent): void {
      throw new Error("STUB");
  }

  private _handlePointerMove(event: PointerEvent): void {
      throw new Error("STUB");
  }

  private _handlePointerUp(event: PointerEvent): void {
      throw new Error("STUB");
  }

  private _getPointGroupOptions(group?: PointGroup): PointGroupOptions {
      throw new Error("STUB");
  }

  // Private methods
  private _strokeBegin(event: SignatureEvent): void {
      throw new Error("STUB");
  }

  private _strokeUpdate(event: SignatureEvent): void {
      throw new Error("STUB");
  }

  private _strokeEnd(event: SignatureEvent, shouldUpdate = true): void {
      throw new Error("STUB");
  }

  private _handlePointerEvents(): void {
      throw new Error("STUB");
  }

  private _handleMouseEvents(): void {
      throw new Error("STUB");
  }

  private _handleTouchEvents(): void {
      throw new Error("STUB");
  }

  // Called when a new line is started
  private _reset(options: PointGroupOptions): void {
      throw new Error("STUB");
  }

  private _createPoint(x: number, y: number, pressure: number): Point {
      throw new Error("STUB");
  }

  // Add point to _lastPoints array and generate a new curve if there are enough points (i.e. 3)
  private _addPoint(point: Point, options: PointGroupOptions): Bezier | null {
      throw new Error("STUB");
  }

  private _calculateCurveWidths(
    startPoint: Point,
    endPoint: Point,
    options: PointGroupOptions,
  ): { start: number; end: number } {
      throw new Error("STUB");
  }

  private _strokeWidth(velocity: number, options: PointGroupOptions): number {
      throw new Error("STUB");
  }

  private _drawCurveSegment(x: number, y: number, width: number): void {
      throw new Error("STUB");
  }

  private _drawCurve(curve: Bezier, options: PointGroupOptions): void {
      throw new Error("STUB");
  }

  private _drawDot(point: BasicPoint, options: PointGroupOptions): void {
      throw new Error("STUB");
  }

  private _fromData(
    pointGroups: PointGroup[],
    drawCurve: SignaturePad['_drawCurve'],
    drawDot: SignaturePad['_drawDot'],
  ): void {
      throw new Error("STUB");
  }

  public toSVG({
    includeBackgroundColor = false,
    includeDataUrl = false,
  }: ToSVGOptions = {}): string {
      throw new Error("STUB");
  }
}
