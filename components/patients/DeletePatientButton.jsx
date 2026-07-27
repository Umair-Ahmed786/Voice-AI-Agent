'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '../ui/Button';
import Dialog from '../ui/Dialog';
import { useToast } from '../ui/Toast';
import { deletePatient } from '../../lib-frontend/api';

export default function DeletePatientButton({ patient }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const toast = useToast();

  async function handleConfirm() {
    setBusy(true);
    const { error } = await deletePatient(patient.patient_id);
    setBusy(false);
    if (error) {
      toast.error(error.message || 'Could not delete patient');
      setOpen(false);
      return;
    }
    toast.success(`${patient.first_name} ${patient.last_name} was deleted`);
    setOpen(false);
    router.push('/patients');
    router.refresh();
  }

  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Delete patient
      </Button>
      <Dialog
        open={open}
        onClose={() => (busy ? null : setOpen(false))}
        title="Delete patient?"
        description={`This will remove ${patient.first_name} ${patient.last_name} from the active list. The record is soft-deleted and can be restored by an administrator if needed.`}
        confirmLabel="Delete"
        confirmVariant="danger"
        onConfirm={handleConfirm}
        busy={busy}
      />
    </>
  );
}
