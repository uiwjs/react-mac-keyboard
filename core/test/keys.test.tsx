import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import MacKeyBoard from '../src';

jest.mock('../src/style/index.less', () => ({}));

it('highlights fn independently of the circle key', () => {
  const { getByText, rerender } = render(<MacKeyBoard keyCode={[-1]} />);
  const fn = getByText('fn').closest('li')!;
  const circle = getByText('〇').closest('li')!;
  expect(fn.classList.contains('pressed')).toBe(true);
  expect(circle.classList.contains('pressed')).toBe(false);

  rerender(<MacKeyBoard keyCode={[-2]} />);
  expect(fn.classList.contains('pressed')).toBe(false);
  expect(circle.classList.contains('pressed')).toBe(true);
});

it('reports distinct codes in mouse callbacks', () => {
  const onMouseDown = jest.fn();
  const { getByText } = render(<MacKeyBoard onMouseDown={onMouseDown} />);
  fireEvent.mouseDown(getByText('fn'));
  fireEvent.mouseDown(getByText('〇'));
  expect(onMouseDown.mock.calls.map(([, item]) => item.keycode)).toEqual([-1, -2]);
});
