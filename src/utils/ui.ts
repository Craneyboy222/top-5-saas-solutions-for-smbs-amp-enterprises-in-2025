export const toggleModal = (modalId: string, show: boolean) => {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = show ? 'block' : 'none';
  }
};