// Interface for point data structure used e.g. in SignaturePad#fromData method
export interface BasicPoint {
  x: number;
  y: number;
  pressure: number;
  time: number;
}

export class Point implements BasicPoint {
  public x: number;
  public y: number;
  public pressure: number;
  public time: number;

  constructor(x: number, y: number, pressure?: number, time?: number) {
      throw new Error("STUB");
  }

  public distanceTo(start: BasicPoint): number {
      throw new Error("STUB");
  }

  public equals(other: BasicPoint): boolean {
      throw new Error("STUB");
  }

  public velocityFrom(start: BasicPoint): number {
      throw new Error("STUB");
  }
}
