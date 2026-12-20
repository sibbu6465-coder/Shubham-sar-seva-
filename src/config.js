// Publish only centre-confirmed details. Use international format for telephone numbers.
const numbers = ['+918931014594', '+919839367071', '+918299473497']
export const centre = {
  name: ['Shubham Accredited Driver Training Centre', 'शुभम् प्रत्यायन चालन प्रशिक्षण केन्द्र'],
  operator: ['Shubham Sarva Seva', 'शुभम् सर्व सेवा'],
  numbers,
  phone: numbers[0],
  whatsapp: numbers[0],
  email: 'shubhamsarvaseva@gmail.com',
  hours: ['', ''],
  address: ['758F+458, Barhuli, Chandauli, Uttar Pradesh 232120, India', '758F+458, बरहुली, चन्दौली, उत्तर प्रदेश 232120, भारत'],
  mapQuery: '25.264868,83.173302',
  leadership: [
    {name:['Mr. Arvind Kumar Singh','श्री अरविन्द कुमार सिंह'],role:['Director','निदेशक'],portrait:'director'},
    {name:['Mr. Pradeep Kumar Singh','श्री प्रदीप कुमार सिंह'],role:['Centre Manager','केन्द्र प्रबंधक'],portrait:'manager'}
  ],
  // Set to a trusted HTTPS handler that accepts the same JSON format for static hosting.
  submissionUrl: './api/requests',
  approvedFeatures: ['tracks', 'classrooms', 'simulators', 'safety'],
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
