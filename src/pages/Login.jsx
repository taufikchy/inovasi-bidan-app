import { useNavigate } from 'react-router-dom';
import { Container, Card, Button } from 'react-bootstrap';

export default function Login() {
  const navigate = useNavigate();

  return (
    <Container fluid className="d-flex flex-column align-items-center justify-content-center min-vh-100" style={{ backgroundColor: '#F8F9FA' }}>
      <Card className="p-4 text-center shadow-lg" style={{ maxWidth: '400px', width: '100%', borderRadius: '1rem', borderColor: '#E9ECEF' }}>
        <Card.Body>
          <h1 className="mb-3" style={{ color: '#343A40', fontSize: '2rem', fontWeight: 'bold' }}>Selamat Datang di Aplikasi Bidan!</h1>
          <p className="mb-4" style={{ color: '#6C757D' }}>Silakan masuk untuk melanjutkan.</p>
          <div className="d-grid gap-3">
            <Button 
              variant="primary" 
              onClick={() => navigate("/pasien")}
              className="py-3"
              style={{ backgroundColor: '#F8D7DA', borderColor: '#F8D7DA', color: '#343A40', fontWeight: 'bold', borderRadius: '0.5rem' }}
            >
              Masuk sebagai Pasien
            </Button>
            <Button 
              variant="success" 
              onClick={() => navigate("/nakes")}
              className="py-3"
              style={{ backgroundColor: '#D4EDDA', borderColor: '#D4EDDA', color: '#343A40', fontWeight: 'bold', borderRadius: '0.5rem' }}
            >
              Masuk sebagai Nakes
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}