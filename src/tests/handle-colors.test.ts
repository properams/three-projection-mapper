import { afterEach, describe, expect, it } from 'vitest';
import { WARP_HANDLE_STYLE, getHandleColors, setHandleColors } from '../core/defaults';

const ORIGINAL = getHandleColors();

describe('setHandleColors', () => {
  afterEach(() => {
    setHandleColors(ORIGINAL);
  });

  it('defaults to the orange handles', () => {
    expect(getHandleColors().gridColor).toBe('orange');
    expect(getHandleColors().outlineColor).toBe('orange');
  });

  it('sets only the given colours and returns the colours in use', () => {
    const result = setHandleColors({ gridColor: '#f5c26b', outlineColor: '#f5c26b' });
    expect(result.gridColor).toBe('#f5c26b');
    expect(result.outlineColor).toBe('#f5c26b');
    expect(result.selectedColor).toBe(ORIGINAL.selectedColor);
    expect(WARP_HANDLE_STYLE.gridColor).toBe('#f5c26b');
  });

  it('ignores unknown keys, empty strings and non-strings', () => {
    setHandleColors({ gridColor: '', selectedScale: 3 } as never);
    setHandleColors({ outlineColor: 42 } as never);
    expect(getHandleColors()).toEqual(ORIGINAL);
    expect(WARP_HANDLE_STYLE.selectedScale).toBe(1.4);
  });
});
