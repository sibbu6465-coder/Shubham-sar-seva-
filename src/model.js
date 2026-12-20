export const courses = [
  { id:'car', name:['Light Motor Vehicle (LMV)','हल्का मोटर वाहन (LMV)'], fee:6000, practical:21, theory:8 },
  { id:'truck', name:['Medium / Heavy Motor Vehicle','मध्यम / भारी मोटर वाहन'], fee:10000, practical:22, theory:16 },
  { id:'rickshaw', name:['E-Rickshaw Training','ई-रिक्शा प्रशिक्षण'], fee:6000, practical:2, theory:8 },
  { id:'engine', name:['Vehicle Mechanism, Maintenance & Fuel Efficiency','वाहन तंत्र, रखरखाव और ईंधन दक्षता'], fee:1000, practical:8, theory:4 },
  { id:'safety', name:['Traffic Education & Stress Management','यातायात शिक्षा और तनाव प्रबंधन'], fee:5000, practical:3, theory:3 },
  { id:'fire', name:['Vehicle Fire Hazards Training','वाहन में आग के खतरों का प्रशिक्षण'], fee:5000, practical:2, theory:2 },
  { id:'suv', name:['Refresher / Orientation Course','पुनश्चर्या / परिचय पाठ्यक्रम'], fee:1000, practical:6, theory:4 }
]
export const batches = [['Morning','सुबह'],['Afternoon','दोपहर'],['Evening','शाम'],['Flexible','कोई भी समय']]
export const money = amount => '₹' + amount.toLocaleString('en-IN')
export const courseFor = id => courses.find(item=>item.id===id)
export const phoneDigits = value => value.replace(/[\s()-]/g,'').replace(/^(\+91|91)(?=\d{10}$)/,'')
export function validate(values) {
  const errors = {}
  if(!['admission','enquiry'].includes(values.kind)) errors.kind=['Invalid request','अनुरोध मान्य नहीं है']
  if((values.kind==='admission'||values.course) && !courseFor(values.course)) errors.course=['Choose a course.','कोर्स चुनें।']
  if(typeof values.name!=='string'||!/^.{2,80}$/u.test(values.name.trim())||!/[\p{L}]/u.test(values.name)) errors.name=['Enter your full name (2–80 characters).','अपना पूरा नाम लिखें (2–80 अक्षर)।']
  if(typeof values.phone!=='string'||!/^\d{10}$/.test(phoneDigits(values.phone))) errors.phone=['Enter a 10-digit Indian phone number.','भारत का 10 अंकों का फ़ोन नंबर लिखें।']
  if(values.kind==='admission' && (!Number.isInteger(values.batch)||!batches[values.batch])) errors.batch=['Select a preferred batch.','अपना पसंदीदा बैच चुनें।']
  if(values.kind==='enquiry' && (typeof values.message!=='string'||values.message.trim().length<3||values.message.length>1000)) errors.message=['Write your question (3–1,000 characters).','अपना सवाल लिखें (3–1,000 अक्षर)।']
  return errors
}
export const quiz = [
  {
    q:['Who should fasten their seat belt before the car moves?','कार चलने से पहले किसे सीट बेल्ट लगानी चाहिए?'],
    options:[['Only the driver','सिर्फ़ चालक को'],['Everyone in the car','कार में सभी को'],['Only people in front','सिर्फ़ आगे बैठे लोगों को']],
    correct:1, reason:['Buckle up in the front and back, even for a short journey.','छोटे सफ़र में भी आगे और पीछे की सीट पर बेल्ट लगाएँ।']
  },
  {
    q:['Your phone rings while you’re driving. What should you do?','गाड़ी चलाते समय फ़ोन बजे तो क्या करें?'],
    options:[['Wait until safely parked','सुरक्षित जगह पर पार्क करने तक रुकें'],['Check the screen quickly','जल्दी से स्क्रीन देखें'],['Pick up on a straight road','सीधी सड़क पर फ़ोन उठाएँ']],
    correct:0, reason:['Keep your attention on the road. Return the call from a safe parking spot.','सड़क पर ध्यान रखें। सुरक्षित जगह पार्क करके ही कॉल करें।']
  },
  {
    q:['Where should you cross a busy road on foot?','पैदल व्यस्त सड़क कहाँ पार करनी चाहिए?'],
    options:[['Between parked cars','खड़ी गाड़ियों के बीच से'],['At a bend','मोड़ पर'],['At a designated crossing','निर्धारित पैदल क्रॉसिंग पर']],
    correct:2, reason:['Use a marked crossing, follow the signals and check both ways.','निर्धारित क्रॉसिंग पर संकेतों का पालन करें और दोनों ओर देखकर चलें।']
  }
]
