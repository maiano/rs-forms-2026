import { fireEvent } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Modal } from './modal';
import { render, screen, userEvent, waitFor } from '@/test/test-utils';

describe('Modal', () => {
  it('renders in a portal when open', () => {
    const { container } = render(
      <Modal open title="Profile form" onClose={vi.fn()}>
        <button type="button">Focusable action</button>
      </Modal>
    );

    expect(container).toBeEmptyDOMElement();
    expect(screen.getByRole('dialog', { name: 'Profile form' })).toBeInTheDocument();
  });

  it('closes on Escape', async () => {
    const handleClose = vi.fn();

    render(
      <Modal open title="Profile form" onClose={handleClose}>
        <button type="button">Focusable action</button>
      </Modal>
    );

    fireEvent.keyDown(document, { key: 'Escape' });

    await waitFor(() => {
      expect(handleClose).toHaveBeenCalledTimes(1);
    });
  });

  it('closes when clicking outside the dialog', async () => {
    const handleClose = vi.fn();

    render(
      <Modal open title="Profile form" onClose={handleClose}>
        <button type="button">Focusable action</button>
      </Modal>
    );

    fireEvent.click(screen.getByRole('dialog').parentElement as HTMLElement);

    await waitFor(() => {
      expect(handleClose).toHaveBeenCalledTimes(1);
    });
  });

  it('returns focus to the trigger after close', async () => {
    const user = userEvent.setup();

    function Example() {
      const [open, setOpen] = React.useState(false);

      return (
        <div>
          <button type="button" onClick={() => setOpen(true)}>
            Open modal
          </button>
          <Modal open={open} title="Profile form" onClose={() => setOpen(false)}>
            <button type="button">Focusable action</button>
          </Modal>
        </div>
      );
    }

    const React = await import('react');
    render(<Example />);

    const trigger = screen.getByRole('button', { name: 'Open modal' });
    await user.click(trigger);

    await user.click(screen.getByRole('button', { name: 'Close modal' }));

    await waitFor(() => {
      expect(trigger).toHaveFocus();
    });
  });

  it('supports explicit initial focus target', async () => {
    const initialFocusRef = createRef<HTMLInputElement>();

    render(
      <Modal open title="Profile form" onClose={vi.fn()} initialFocusRef={initialFocusRef}>
        <div>
          <button type="button">First action</button>
          <input ref={initialFocusRef} aria-label="Name" />
        </div>
      </Modal>
    );

    await waitFor(() => {
      expect(screen.getByRole('textbox', { name: 'Name' })).toHaveFocus();
    });
  });

  it('traps focus inside the dialog', async () => {
    render(
      <Modal open title="Profile form" onClose={vi.fn()}>
        <div>
          <input aria-label="Name" />
          <button type="button">Save</button>
        </div>
      </Modal>
    );

    const saveButton = screen.getByRole('button', { name: 'Save' });
    const closeButton = screen.getByRole('button', { name: 'Close modal' });

    await waitFor(() => {
      expect(closeButton).toHaveFocus();
    });

    saveButton.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(closeButton).toHaveFocus();

    closeButton.focus();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(saveButton).toHaveFocus();
  });
});
