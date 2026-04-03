import { ArrowLeft, XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Container, Button, Card, ListGroup, Modal, Row, Col } from 'react-bootstrap';

export default function NakesDashboard() {
  const navigate = useNavigate();
  const [pasienList, setPasienList] = useState([]);
  const [dailyReports, setDailyReports] = useState({});
  const [selectedPasienReport, setSelectedPasienReport] = useState(null);

  useEffect(() => {
    const storedPasien = JSON.parse(localStorage.getItem('pasienList')) || [];
    setPasienList(storedPasien);
    const storedReports = JSON.parse(localStorage.getItem('pasienDailyReports')) || {};
    setDailyReports(storedReports);
  }, []);

  const handleViewReport = (pasien) => {
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const report = dailyReports[pasien.id] && dailyReports[pasien.id][today]; // Access report by pasien.id and then date
    if (report) {
      setSelectedPasienReport({ pasien, report });
    } else {
      alert('Belum ada laporan harian untuk pasien ini hari ini.');
      setSelectedPasienReport(null);
    }
  };

  return (
    <Container className="py-4" style={{ backgroundColor: '#F8F9FA', minHeight: '100vh' }}>
      <Button
        variant="link"
        onClick={() => navigate("/")}
        className="mb-4 d-flex align-items-center text-secondary"
        style={{ textDecoration: 'none', color: '#6C757D' }}
      >
        <ArrowLeft size={20} className="me-2" style={{ color: '#D4EDDA' }} /> Kembali
      </Button>
      <Card className="shadow-sm p-4" style={{ borderRadius: '1rem', maxWidth: '800px', margin: 'auto' }}>
        <Card.Title className="text-center mb-4" style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#343A40' }}>
          Dashboard Tenaga Kesehatan
        </Card.Title>
        <Card.Text className="text-center text-secondary mb-4">
          Selamat datang, Tenaga Kesehatan. Anda bisa melihat daftar pasien dan
          memantau laporan mereka di sini.
        </Card.Text>

        <Button
          onClick={() => navigate("/nakes/register-pasien")}
          className="w-100 mb-4"
          style={{ backgroundColor: '#D4EDDA', borderColor: '#D4EDDA', color: '#343A40', fontWeight: 'bold' }}
        >
          Daftarkan Pasien Baru
        </Button>

        <Row className="g-4">
          <Col md={6}>
            <Card className="h-100" style={{ borderRadius: '0.75rem', borderColor: '#F8D7DA' }}>
              <Card.Body>
                <Card.Title className="mb-3" style={{ fontSize: '1.25rem', fontWeight: 'semibold', color: '#343A40' }}>
                  Daftar Pasien
                </Card.Title>
                <ListGroup variant="flush">
                  {pasienList.length > 0 ? (
                    pasienList.map((pasien) => (
                      <ListGroup.Item key={pasien.id} className="d-flex justify-content-between align-items-center py-3">
                        <div>
                          <span className="fw-semibold" style={{ color: '#343A40' }}>{pasien.nama}</span>
                          <p className="text-muted mb-0" style={{ fontSize: '0.875rem' }}>Usia Kehamilan: {pasien.usiaKehamilan} minggu</p>
                        </div>
                        <div className="d-flex align-items-center">
                          <span className={`fw-medium me-3 ${pasien.statusTTD === 'Rutin' ? 'text-success' : 'text-danger'}`} style={{ fontSize: '0.875rem' }}>
                            TTD: {pasien.statusTTD}
                          </span>
                          <Button
                            variant="outline-success"
                            size="sm"
                            onClick={() => handleViewReport(pasien)}
                            style={{ borderColor: '#D4EDDA', color: '#D4EDDA' }}
                          >
                            Lihat Laporan
                          </Button>
                        </div>
                      </ListGroup.Item>
                    ))
                  ) : (
                    <ListGroup.Item className="text-center text-muted">Belum ada pasien terdaftar.</ListGroup.Item>
                  )}
                </ListGroup>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="h-100" style={{ borderRadius: '0.75rem', borderColor: '#F8D7DA' }}>
              <Card.Body>
                <Card.Title className="mb-3" style={{ fontSize: '1.25rem', fontWeight: 'semibold', color: '#343A40' }}>
                  Laporan Harian
                </Card.Title>
                <Card.Text className="text-muted">
                  Ringkasan laporan minum obat pasien hari ini.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Card>

      {/* Modal Laporan Pasien */}
      <Modal show={!!selectedPasienReport} onHide={() => setSelectedPasienReport(null)} centered>
        <Modal.Header closeButton>
          <Modal.Title style={{ color: '#343A40', fontWeight: 'bold' }}>Detail Pasien & Laporan Harian</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedPasienReport && (
            <>
              <h5 className="fw-bold mb-3" style={{ color: '#343A40' }}>Informasi Pasien:</h5>
              <p><span className="fw-semibold">Nama Ibu:</span> {selectedPasienReport.pasien.nama}</p>
              <p><span className="fw-semibold">Nama Suami:</span> {selectedPasienReport.pasien.namaSuami}</p>
              <p><span className="fw-semibold">Umur Ibu:</span> {selectedPasienReport.pasien.umurIbu} tahun</p>
              <p><span className="fw-semibold">No HP:</span> {selectedPasienReport.pasien.noHp}</p>
              <p><span className="fw-semibold">Alamat:</span> {selectedPasienReport.pasien.alamat}</p>
              <p><span className="fw-semibold">Usia Kehamilan:</span> {selectedPasienReport.pasien.usiaKehamilan} minggu</p>
              <p><span className="fw-semibold">Kehamilan Ke:</span> {selectedPasienReport.pasien.kehamilanKeBerapa}</p>
              <p><span className="fw-semibold">Pernah Keguguran:</span> {selectedPasienReport.pasien.pernahKeguguran} {selectedPasienReport.pasien.jumlahKeguguran && `(${selectedPasienReport.pasien.jumlahKeguguran} kali)`}</p>
              <p><span className="fw-semibold">HPHT:</span> {selectedPasienReport.pasien.hpht}</p>
              <p><span className="fw-semibold">HPL:</span> {selectedPasienReport.pasien.hpl}</p>
              <p><span className="fw-semibold">Data Lab HB Terakhir:</span> {selectedPasienReport.pasien.dataLabHbTerakhir}</p>

              <h5 className="fw-bold mt-4 mb-3" style={{ color: '#343A40' }}>Laporan Minum Obat Hari Ini:</h5>
              <p><span className="fw-semibold">Status TTD:</span> {selectedPasienReport.report.statusTTD}</p>
              <p><span className="fw-semibold">Waktu Lapor:</span> {new Date(selectedPasienReport.report.timestamp).toLocaleString()}</p>
              {selectedPasienReport.report.image && (
                <div>
                  <p className="fw-semibold mt-3 mb-2">Bukti Foto:</p>
                  <img src={selectedPasienReport.report.image} alt="Bukti Minum Obat" className="img-fluid rounded shadow-sm" />
                </div>
              )}
            </>
          )}
        </Modal.Body>
      </Modal>
    </Container>
  );
}
