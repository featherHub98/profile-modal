import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

export default function UseModal({ show, onHide, formData }) {
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Contact Us Submission</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <h6>Thank you for your message! Here's what you submitted:</h6>
        <div className="mt-3">
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Message:</strong> {formData.message}</p>
        </div>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
        <Button variant="primary" onClick={onHide}>
          OK
        </Button>
      </Modal.Footer>
    </Modal>
  );
}