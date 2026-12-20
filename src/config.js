// Publish only centre-confirmed details. Use international format for telephone numbers.
export const centre = {
  phone: '',
  whatsapp: '',
  hours: ['', ''],
  address: ['Barhuli, Uttar Pradesh, India', 'बरहुली, उत्तर प्रदेश, भारत'],
  mapQuery: 'Barhuli, Uttar Pradesh, India',
  // Set to a trusted HTTPS handler that accepts the same JSON format for static hosting.
  submissionUrl: './api/requests',
  approvedFeatures: [],
  // Replace these illustrative photos with the centre's images, then set this to true.
  verifiedPhotos: false,
  gallery: [
    ['campus', 'Training campus', 'प्रशिक्षण परिसर'],
    ['classroom', 'Classroom learning', 'कक्षा में पढ़ाई'],
    ['track', 'Driving track', 'ड्राइविंग ट्रैक'],
    ['practice', 'Practical session', 'ड्राइविंग अभ्यास'],
    ['learner', 'Training vehicle', 'प्रशिक्षण वाहन']
  ]
}
