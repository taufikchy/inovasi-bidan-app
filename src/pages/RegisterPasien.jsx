import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Container, Form, Button, Card, Row, Col } from 'react-bootstrap';

export default function RegisterPasien() {
  const navigate = useNavigate();
  const [namaPasien, setNamaPasien] = useState('');
  const [idPasien, setIdPasien] = useState('');
  const [namaSuami, setNamaSuami] = useState('');
  const [umurIbu, setUmurIbu] = useState('');
  const [noHp, setNoHp] = useState('');
  const [alamat, setAlamat] = useState('');
  const [usiaKehamilan, setUsiaKehamilan] = useState('');
  const [kehamilanKeBerapa, setKehamilanKeBerapa] = useState('');
  const [pernahKeguguran, setPernahKeguguran] = useState('Tidak');
  const [jumlahKeguguran, setJumlahKeguguran] = useState('');
  const [hpht, setHpht] = useState('');
  const [hpl, setHpl] = useState('');
  const [dataLabHbTerakhir, setDataLabHbTerakhir] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const newPasien = {
      id: idPasien || Date.now().toString(),
      nama: namaPasien,
      namaSuami,
      umurIbu,
      noHp,
      alamat,
      usiaKehamilan,
      kehamilanKeBerapa,
      pernahKeguguran,
      jumlahKeguguran: pernahKeguguran === 'Ya' ? jumlahKeguguran : '',
      hpht,
      hpl,
      dataLabHbTerakhir,
      statusTTD: 'Belum Lapor'
    };
    
    const existingPasien = JSON.parse(localStorage.getItem('pasienList')) || [];
    const updatedPasienList = [...existingPasien, newPasien];
    localStorage.setItem('pasienList', JSON.stringify(updatedPasienList));

    alert(`Pasien ${namaPasien} berhasil didaftarkan!`);
    // Reset form fields
    setNamaPasien('');
    setIdPasien('');
    setNamaSuami('');
    setUmurIbu('');
    setNoHp('');
    setAlamat('');
    setUsiaKehamilan('');
    setKehamilanKeBerapa('');
    setPernahKeguguran('Tidak');
    setJumlahKeguguran('');
    setHpht('');
    setHpl('');
    setDataLabHbTerakhir('');
    navigate('/nakes'); // Kembali ke dashboard nakes setelah pendaftaran
  };

  return (
    <Container className="py-4" style={{ backgroundColor: '#F8F9FA', minHeight: '100vh' }}>
      <Button
        variant="link"
        onClick={() => navigate("/nakes")}
        className="mb-4 d-flex align-items-center text-secondary"
        style={{ textDecoration: 'none', color: '#6C757D' }}
      >
        <ArrowLeft size={20} className="me-2" style={{ color: '#D4EDDA' }} /> Kembali
      </Button>
      <Card className="shadow-sm p-4" style={{ borderRadius: '1rem', maxWidth: '500px', margin: 'auto' }}>
        <Card.Title className="text-center mb-4" style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#343A40' }}>
          Daftarkan Pasien Baru
        </Card.Title>

        <Form onSubmit={handleSubmit} className="space-y-4">
          <Form.Group className="mb-3" controlId="namaPasien">
            <Form.Label style={{ color: '#343A40' }}>Nama Ibu</Form.Label>
            <Form.Control
              type="text"
              value={namaPasien}
              onChange={(e) => setNamaPasien(e.target.value)}
              required
              style={{ borderColor: '#D4EDDA', boxShadow: 'none' }}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="namaSuami">
            <Form.Label style={{ color: '#343A40' }}>Nama Suami</Form.Label>
            <Form.Control
              type="text"
              value={namaSuami}
              onChange={(e) => setNamaSuami(e.target.value)}
              required
              style={{ borderColor: '#D4EDDA', boxShadow: 'none' }}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="umurIbu">
            <Form.Label style={{ color: '#343A40' }}>Umur Ibu</Form.Label>
            <Form.Control
              type="number"
              value={umurIbu}
              onChange={(e) => setUmurIbu(e.target.value)}
              required
              style={{ borderColor: '#D4EDDA', boxShadow: 'none' }}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="noHp">
            <Form.Label style={{ color: '#343A40' }}>No HP (Whatsapp)</Form.Label>
            <Form.Control
              type="tel"
              value={noHp}
              onChange={(e) => setNoHp(e.target.value)}
              required
              style={{ borderColor: '#D4EDDA', boxShadow: 'none' }}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="alamat">
            <Form.Label style={{ color: '#343A40' }}>Alamat</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              required
              style={{ borderColor: '#D4EDDA', boxShadow: 'none' }}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="usiaKehamilan">
            <Form.Label style={{ color: '#343A40' }}>Usia Kehamilan (minggu)</Form.Label>
            <Form.Control
              type="number"
              value={usiaKehamilan}
              onChange={(e) => setUsiaKehamilan(e.target.value)}
              required
              style={{ borderColor: '#D4EDDA', boxShadow: 'none' }}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="kehamilanKeBerapa">
            <Form.Label style={{ color: '#343A40' }}>Kehamilan Ke Berapa</Form.Label>
            <Form.Control
              type="number"
              value={kehamilanKeBerapa}
              onChange={(e) => setKehamilanKeBerapa(e.target.value)}
              required
              style={{ borderColor: '#D4EDDA', boxShadow: 'none' }}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="pernahKeguguran">
            <Form.Label style={{ color: '#343A40' }}>Pernah Keguguran?</Form.Label>
            <Form.Select
              value={pernahKeguguran}
              onChange={(e) => setPernahKeguguran(e.target.value)}
              style={{ borderColor: '#D4EDDA', boxShadow: 'none' }}
            >
              <option value="Tidak">Tidak</option>
              <option value="Ya">Ya</option>
            </Form.Select>
          </Form.Group>

          {pernahKeguguran === 'Ya' && (
            <Form.Group className="mb-3" controlId="jumlahKeguguran">
              <Form.Label style={{ color: '#343A40' }}>Berapa kali?</Form.Label>
              <Form.Control
                type="number"
                value={jumlahKeguguran}
                onChange={(e) => setJumlahKeguguran(e.target.value)}
                required
                style={{ borderColor: '#D4EDDA', boxShadow: 'none' }}
              />
            </Form.Group>
          )}

          <Form.Group className="mb-3" controlId="hpht">
            <Form.Label style={{ color: '#343A40' }}>HPHT (Hari Pertama Haid Terakhir)</Form.Label>
            <Form.Control
              type="date"
              value={hpht}
              onChange={(e) => setHpht(e.target.value)}
              required
              style={{ borderColor: '#D4EDDA', boxShadow: 'none' }}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="hpl">
            <Form.Label style={{ color: '#343A40' }}>HPL (Hari Perkiraan Lahir)</Form.Label>
            <Form.Control
              type="date"
              value={hpl}
              onChange={(e) => setHpl(e.target.value)}
              required
              style={{ borderColor: '#D4EDDA', boxShadow: 'none' }}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="dataLabHbTerakhir">
            <Form.Label style={{ color: '#343A40' }}>Data Lab Hemoglobin (HB) Terakhir</Form.Label>
            <Form.Control
              type="number"
              step="0.1"
              value={dataLabHbTerakhir}
              onChange={(e) => setDataLabHbTerakhir(e.target.value)}
              required
              style={{ borderColor: '#D4EDDA', boxShadow: 'none' }}
            />
          </Form.Group>

          <Button
            variant="primary"
            type="submit"
            className="w-100"
            style={{ backgroundColor: '#F8D7DA', borderColor: '#F8D7DA', color: '#343A40', fontWeight: 'bold', borderRadius: '0.5rem' }}
          >
            Daftarkan Pasien
          </Button>
        </Form>
      </Card>
    </Container>
  );
}
