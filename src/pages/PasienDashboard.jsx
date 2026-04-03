import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Card, Button, Accordion, Form, Alert, Row, Col } from 'react-bootstrap';
import { ArrowLeft, Upload, CheckCircle, Bell } from 'lucide-react';

export default function PasienDashboard() {
  const navigate = useNavigate();
  const [reminderTime, setReminderTime] = useState('');
  const [showReminder, setShowReminder] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null); // State for uploaded image preview
  const [dailyReportSubmitted, setDailyReportSubmitted] = useState(false); // State for daily report submission

  const educationalMaterials = [
    {
      title: "Anemia pada Ibu Hamil",
      content: "Anemia pada ibu hamil adalah kondisi ketika kadar hemoglobin (Hb) dalam darah lebih rendah dari normal, sehingga tubuh tidak mampu membawa oksigen secara optimal ke jaringan ibu dan janin. Pada kehamilan, anemia umumnya ditetapkan bila kadar Hb < 11 g/dL."
    },
    {
      title: "Penyebab Anemia pada Ibu Hamil",
      content: `
        <ul class="list-disc list-inside space-y-1">
          <li>Pola makan tidak bergizi seimbang</li>
          <li>Ibu hamil kekurangan energi kronis (KEK)</li>
          <li>Jarak kehamilan terlalu dekat</li>
          <li>Infeksi kronis atau penyakit tertentu, seperti cacingan dan malaria</li>
        </ul>
      `
    },
    {
      title: "Tanda dan Gejala Anemia",
      content: `
        <ul class="list-disc list-inside space-y-1">
          <li>5L: Lemah, Lelah, Letih, Lesu, dan Lunglai</li>
          <li>Pusing atau sakit kepala</li>
          <li>Wajah pucat</li>
          <li>Sesak napas</li>
          <li>Jantung berdebar</li>
        </ul>
      `
    },
    {
      title: "Dampak Anemia pada Ibu dan Janin",
      content: `
        <p class="font-weight-bold mb-1">Pada Ibu:</p>
        <ul class="list-disc list-inside space-y-1 mb-3">
          <li>Risiko perdarahan saat persalinan</li>
          <li>Infeksi lebih mudah terjadi</li>
          <li>Kelelahan berat</li>
        </ul>
        <p class="font-weight-bold mb-1">Pada Janin:</p>
        <ul class="list-disc list-inside space-y-1">
          <li>Berat badan lahir rendah (BBLR)</li>
          <li>Kelahiran prematur</li>
          <li>Gangguan pertumbuhan janin</li>
          <li>Risiko kematian bayi</li>
        </ul>
      `
    },
    {
      title: "Cara Mencegah Anemia pada Ibu Hamil",
      content: `
        <ul class="list-disc list-inside space-y-1">
          <li>Konsumsi Tablet Tambah Darah (TTD) atau Multiple Micronutrient Supplement (MMS) setiap hari selama kehamilan.</li>
          <li>Pola Makan Bergizi Seimbang: Perbanyak makanan tinggi zat besi, seperti daging merah, hati ayam atau sapi, ikan, sayuran hijau (bayam, kangkung), dan kacang-kacangan.</li>
          <li>Konsumsi Vitamin C: Vitamin C membantu penyerapan zat besi, seperti jeruk, jambu, tomat.</li>
          <li>Hindari Penghambat Penyerapan Zat Besi: Penghambat penyerapan zat besi, seperti teh dan kopi.</li>
          <li>Pemeriksaan Kehamilan Rutin: Periksa Hb secara berkala di fasilitas kesehatan.</li>
        </ul>
      `
    },
  ];

  // Effect to load reminder time
  useEffect(() => {
    const storedReminderTime = localStorage.getItem('reminderTime');
    if (storedReminderTime) {
      setReminderTime(storedReminderTime);
    }
  }, []);

  // Effect to check daily report submission status
  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const storedReports = JSON.parse(localStorage.getItem('pasienDailyReports')) || {};
    if (storedReports[today]) {
      setDailyReportSubmitted(true);
      setUploadedImage(storedReports[today].image);
    } else {
      setDailyReportSubmitted(false);
      setUploadedImage(null);
    }
  }, []);

  // Effect to check reminder
  useEffect(() => {
    const checkReminder = () => {
      if (reminderTime) {
        const now = new Date();
        const [reminderHour, reminderMinute] = reminderTime.split(':').map(Number);
        
        const reminderDate = new Date();
        reminderDate.setHours(reminderHour, reminderMinute, 0, 0);

        // Check if reminder time has passed for today
        if (now.getHours() > reminderHour || (now.getHours() === reminderHour && now.getMinutes() >= reminderMinute)) {
          setShowReminder(true);
        } else {
          setShowReminder(false);
        }
      }
    };

    const intervalId = setInterval(checkReminder, 60 * 1000); // Check every minute
    checkReminder(); // Initial check

    return () => clearInterval(intervalId);
  }, [reminderTime]);

  const handleReminderTimeChange = (e) => {
    const newTime = e.target.value;
    setReminderTime(newTime);
    localStorage.setItem('reminderTime', newTime);
    setShowReminder(false); // Reset reminder visibility when time changes
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result); // Store base64 string
      };
      reader.readAsDataURL(file);
    } else {
      setUploadedImage(null);
    }
  };

  const handleSubmitReport = () => {
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const storedReports = JSON.parse(localStorage.getItem('pasienDailyReports')) || {};
    
    storedReports[today] = {
      image: uploadedImage,
      timestamp: new Date().toISOString(),
      statusTTD: 'Rutin'
    };
    localStorage.setItem('pasienDailyReports', JSON.stringify(storedReports));
    setDailyReportSubmitted(true);

    // Update pasienList in localStorage
    const existingPasienList = JSON.parse(localStorage.getItem('pasienList')) || [];
    if (existingPasienList.length > 0) {
      // Assuming the first patient for now, in a real app, you'd identify the current user
      const updatedPasienList = existingPasienList.map(pasien => 
        pasien.id === existingPasienList[0].id ? { ...pasien, statusTTD: 'Rutin' } : pasien
      );
      localStorage.setItem('pasienList', JSON.stringify(updatedPasienList));
    }

    alert('Laporan harian berhasil dikirim!');
  };

  return (
    <Container className="p-3 my-3 bg-light min-vh-100 shadow-lg rounded-3">
      {/* Tombol Kembali */}
      <Button variant="link" onClick={() => navigate("/")} className="mb-3 d-flex align-items-center text-secondary">
        <ArrowLeft size={20} className="me-2" style={{ color: '#D4EDDA' }} /> Kembali
      </Button>

      {/* Judul Utama Aplikasi & Sapaan */}
      <div className="mb-4">
        <h1 className="mb-2" style={{ color: '#343A40', fontSize: '1.8rem', fontWeight: 'bold' }}>APLIKASI PENGINGAT TTD DAN MMS</h1>
        <h2 className="mb-2" style={{ color: '#343A40', fontSize: '1.5rem', fontWeight: 'bold' }}>Halo, Ibu! 👋</h2>
        <p className="text-muted" style={{ fontSize: '0.9rem' }}>Pastikan asupan zat besi terpenuhi. Jangan lupa minum Tablet Tambah Darah (TTD) dan MMS hari ini ya.</p>
      </div>

      {/* Bagian Edukasi (Materi & Dua Video) */}
      <Card className="mb-4 shadow-sm" style={{ borderColor: '#F8D7DA' }}>
        <Card.Body>
          <Card.Title className="mb-3" style={{ color: '#343A40', fontSize: '1.2rem', fontWeight: 'bold' }}>Edukasi Hari Ini</Card.Title>
          
          <Accordion defaultActiveKey="0">
            {educationalMaterials.map((material, index) => (
              <Accordion.Item eventKey={index.toString()} key={index} className="mb-2">
                <Accordion.Header style={{ backgroundColor: '#E9ECEF', color: '#343A40', fontWeight: 'bold', borderRadius: '0.3rem' }}>
                  {material.title}
                </Accordion.Header>
                <Accordion.Body style={{ backgroundColor: '#F8F9FA', color: '#6C757D', fontSize: '0.9rem' }}>
                  <div dangerouslySetInnerHTML={{ __html: material.content }} />
                </Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>

          {/* Dua Video YouTube */}
          <Row className="mt-4 g-3">
            <Col xs={12} md={6}>
              <div className="ratio ratio-4x3 rounded-3 overflow-hidden shadow-sm">
                <iframe 
                  src="https://www.youtube.com/embed/HuWVk6BdSp4" 
                  title="Video Edukasi Anemia" 
                  allowFullScreen
                ></iframe>
              </div>
            </Col>
            <Col xs={12} md={6}>
              <div className="ratio ratio-4x3 rounded-3 overflow-hidden shadow-sm">
                <iframe 
                  src="https://www.youtube.com/embed/eLct8XXuTrg" 
                  title="Video Edukasi MMS" 
                  allowFullScreen
                ></iframe>
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Area Laporan Harian */}
      <Card className="mb-4 shadow-sm" style={{ borderColor: '#E9ECEF' }}>
        <Card.Body>
          <Card.Title className="mb-3" style={{ color: '#343A40', fontSize: '1.2rem', fontWeight: 'bold' }}>Laporan Minum Obat</Card.Title>
          
          {dailyReportSubmitted ? (
            <Alert variant="success" className="d-flex align-items-center" style={{ backgroundColor: '#D4EDDA', borderColor: '#D4EDDA', color: '#343A40' }}>
              <CheckCircle size={24} className="me-3" />
              Terima kasih! Bukti minum obat hari ini sudah terekam.
            </Alert>
          ) : (
            <div className="d-grid gap-3">
              <Form.Group controlId="imageUpload" className="text-center">
                <Form.Label 
                  className="d-block border border-2 border-dashed rounded-3 p-4 cursor-pointer" 
                  style={{ borderColor: '#D4EDDA', backgroundColor: '#F8F9FA' }}
                >
                  {uploadedImage ? (
                    <img src={uploadedImage} alt="Pratinjau Bukti" className="img-fluid mb-3 rounded-3 shadow-sm" style={{ maxHeight: '120px' }} />
                  ) : (
                    <Upload size={40} className="text-success mb-3" style={{ color: '#D4EDDA' }} />
                  )}
                  <p className="mb-1" style={{ color: '#343A40', fontWeight: 'bold' }}>
                    {uploadedImage ? 'Ganti Foto Bukti' : 'Klik untuk upload foto bukti'}
                  </p>
                  <p className="text-muted" style={{ fontSize: '0.8rem' }}>(Sedang minum obat / pegang kemasan)</p>
                </Form.Label>
                <Form.Control 
                  type="file" 
                  className="d-none" 
                  accept="image/*" 
                  onChange={handleImageUpload} 
                />
              </Form.Group>
              <Button 
                variant="primary" 
                onClick={handleSubmitReport}
                disabled={!uploadedImage}
                className="py-3"
                style={{ backgroundColor: '#F8D7DA', borderColor: '#F8D7DA', color: '#343A40', fontWeight: 'bold', borderRadius: '0.5rem' }}
              >
                Kirim Bukti Hari Ini
              </Button>
            </div>
          )}
        </Card.Body>
      </Card>

      {/* Bagian Pengingat Obat */}
      <Card className="mb-4 shadow-sm" style={{ borderColor: '#E9ECEF' }}>
        <Card.Body>
          <Card.Title className="mb-3" style={{ color: '#343A40', fontSize: '1.2rem', fontWeight: 'bold' }}>Atur Pengingat Minum Obat</Card.Title>
          <Form.Group controlId="reminderTime" className="mb-3">
            <Form.Label className="d-block text-muted mb-2">Waktu Pengingat Harian:</Form.Label>
            <Form.Control 
              type="time" 
              value={reminderTime} 
              onChange={handleReminderTimeChange} 
              className="p-2 rounded-3"
              style={{ borderColor: '#D4EDDA', focusRing: '#D4EDDA' }}
            />
          </Form.Group>
          {showReminder && (
            <Alert variant="warning" className="d-flex align-items-center" style={{ backgroundColor: '#F8D7DA', borderColor: '#F8D7DA', color: '#343A40' }}>
              <Bell size={24} className="me-3" />
              Saatnya minum obat TTD dan MMS Anda!
            </Alert>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}