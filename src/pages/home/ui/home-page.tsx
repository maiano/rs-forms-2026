import { useState } from 'react';
import { UncontrolledProfileForm } from '@/features/profile-form/ui/uncontrolled-profile-form';
import { Button, Modal } from '@/shared/ui';
import { SubmissionsList } from '@/widgets/submissions-list/ui/submissions-list';

type ModalType = 'uncontrolled' | 'hook' | null;

const MODAL_COPY: Record<Exclude<ModalType, null>, { title: string; description: string }> = {
  uncontrolled: {
    title: 'Uncontrolled profile form',
    description: 'Uncontrolled flow goes here next.',
  },
  hook: {
    title: 'React Hook Form profile form',
    description: 'RHF flow goes here next.',
  },
};

export function HomePage() {
  const [modalType, setModalType] = useState<ModalType>(null);

  const openUncontrolledModal = () => {
    setModalType('uncontrolled');
  };

  const openHookModal = () => {
    setModalType('hook');
  };

  const closeModal = () => {
    setModalType(null);
  };

  const activeModalCopy = modalType ? MODAL_COPY[modalType] : null;

  return (
    <>
      <main className="app-container py-10 sm:py-14">
        <section className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-start">
          <div className="space-y-6">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              React Forms
            </p>

            <div className="space-y-4">
              <h1 className="text-heading max-w-3xl text-foreground">
                Two profile forms, one page.
              </h1>
              <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
                Open a modal, fill the form, and watch submissions land below.
              </p>
            </div>
          </div>

          <div className="holo-card rounded-4xl border border-border p-6 sm:p-8">
            <h2 className="text-2xl font-heading text-foreground">Pick a form</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Same fields, different approach.
            </p>

            <div className="mt-6 grid gap-3">
              <Button size="lg" onClick={openUncontrolledModal}>
                Open Uncontrolled Form
              </Button>
              <Button size="lg" variant="secondary" onClick={openHookModal}>
                Open React Hook Form
              </Button>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <SubmissionsList />
        </section>
      </main>

      <Modal
        open={modalType !== null}
        title={activeModalCopy?.title ?? ''}
        description={activeModalCopy?.description}
        onClose={closeModal}
      >
        {modalType === 'uncontrolled' ? <UncontrolledProfileForm onSuccess={closeModal} /> : null}
        {modalType === 'hook' ? (
          <div className="rounded-2xl bg-secondary p-5 text-sm text-secondary-foreground">
            RHF form goes here next.
          </div>
        ) : null}
      </Modal>
    </>
  );
}
