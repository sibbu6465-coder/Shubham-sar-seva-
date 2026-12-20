// Publish only centre-confirmed details. Use international format for telephone numbers.
export const centre = {
  name: ['Shubham Accredited Driver Training Centre', 'शुभम् प्रत्यायन चालन प्रशिक्षण केन्द्र'],
  brand: ['Shubham', 'शुभम्'],
  operator: ['Shubham Sarv Seva', 'शुभम् सर्व सेवा'],
  phone: '',
  whatsapp: '',
  hours: ['', ''],
  address: ['Barhuli, Chandauli, Uttar Pradesh, India', 'बरहुली, चन्दौली, उत्तर प्रदेश, भारत'],
  mapQuery: 'Barhuli, Chandauli, Uttar Pradesh, India',
  // Set to a trusted HTTPS handler that accepts the same JSON format for static hosting.
  submissionUrl: './api/requests',
  approvedFeatures: ['tracks', 'simulators'],
  // Use only approved campus photos with faces and location stamps excluded from the assets.
  gallery: [
    ['campus', 'Centre entrance', 'केन्द्र का प्रवेश द्वार'],
    ['track', 'Practice lanes', 'अभ्यास की लेन'],
    ['classroom', 'Three-screen simulator', 'तीन स्क्रीन वाला सिम्युलेटर'],
    ['practice', 'Starting lane', 'शुरुआती लेन'],
    ['gradient', 'Hill ramp', 'चढ़ाई वाला ट्रैक'],
    ['figure-eight', 'Figure-eight track', 'आठ के आकार का ट्रैक'],
    ['simulator', 'Steering simulator', 'स्टीयरिंग सिम्युलेटर'],
    ['parking', 'Parking area', 'पार्किंग क्षेत्र'],
    ['junction', 'Track junction', 'ट्रैक का चौराहा'],
    ['serpentine', 'Serpentine track', 'सर्पाकार ट्रैक'],
    ['turns', 'Turning practice', 'मोड़ का अभ्यास'],
    ['bend', 'Wide bend', 'चौड़ा मोड़'],
    ['approach', 'Ramp approach', 'चढ़ाई से पहले का रास्ता'],
    ['loop', 'Practice circuit', 'अभ्यास का सर्किट']
  ]
}
