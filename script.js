const loginStatus = document.getElementById('navLinks');
const isLoggedIn = true;
const btnHTML = `<button class="nav_btns"><a href="#" class="login_status">Sign up</a></button>
                <button class="nav_btns"><a href="#" class="login_status" >Sign in</a></button>`
if(!isLoggedIn){
    loginStatus.innerHTML += btnHTML;
}
else{
    loginStatus.innerHTML += '<button class="nav_btns"><a href="#">Account</a></button>';
}

const servicesHTML = `
<link rel="stylesheet" href="navbtns.css">
<div class ='servicetag nav_tags'>
<div class = titleCard>
  <header>
    <h1>Our Legal Services</h1>
  </header>
</div>
  <div class="services-container">
    <div class="option-card">
      <h2>Criminal Law</h2>
      <p>Legal defense services for criminal charges, including representation in court, bail hearings, and legal advice for both minor and major offenses.</p>
    </div>

    <div class="option-card">
      <h2>Family Law</h2>
      <p>We assist with divorce proceedings, child custody disputes, alimony claims, and prenuptial agreements to ensure the best outcomes for families.</p>
    </div>

    <div class="option-card">
      <h2>Civil Litigation</h2>
      <p>Representation for disputes involving property, contracts, defamation, and damages. We strive to resolve conflicts through negotiation and litigation.</p>
    </div>

    <div class="option-card">
      <h2>Corporate Law</h2>
      <p>Advisory and legal services for businesses, including company registration, compliance, contracts, mergers, acquisitions, and intellectual property.</p>
    </div>

    <div class="option-card">
      <h2>Real Estate Law</h2>
      <p>Support for property buying, selling, lease agreements, land disputes, and registration. We ensure all real estate transactions are legally sound.</p>
    </div>

    <div class="option-card">
      <h2>Tax Law</h2>
      <p>Consultation and assistance in tax planning, disputes with the tax department, GST compliance, and income tax return issues.</p>
    </div>

    <div class="option-card">
      <h2>Intellectual Property Law</h2>
      <p>Help with trademark registration, copyright claims, patent filing, and protecting creative works and business ideas.</p>
    </div>

    <div class="option-card">
      <h2>Consumer Protection</h2>
      <p>We file and contest consumer complaints, advocate for compensation, and protect client rights under the Consumer Protection Act.</p>
    </div>

    <div class="option-card">
      <h2>Legal Documentation & Notary</h2>
      <p>Preparation of legal documents like affidavits, power of attorney, rental agreements, and notary services.</p>
    </div>
  </div>
  </div>`;
const aboutHTML =
 `<link rel="stylesheet" href="navbtns.css">

<div class='abouttag nav_tags'>
  <div class="titleCard">
    <header>
      <h1>About L&OR Legal Services</h1>
    </header>
  </div>

  <div class="services-container">
    <div class="option-card">
      <h2>Who We Are</h2>
      <p>L&OR Legal Services is a trusted legal firm committed to delivering justice and legal clarity with integrity and precision. Our experienced team of attorneys is driven by the vision to empower individuals and businesses through expert legal guidance.</p>
    </div>

    <div class="option-card">
      <h2>Our Mission</h2>
      <p>Our mission is to provide accessible, ethical, and reliable legal solutions that uphold the law and protect the rights and interests of our clients across all domains.</p>
    </div>

    <div class="option-card">
      <h2>What Sets Us Apart</h2>
      <p>We combine a deep understanding of legal frameworks with a client-focused approach. Whether it's a personal dispute or a complex corporate issue, our strategies are tailored, compassionate, and effective.</p>
    </div>

    <div class="option-card">
      <h2>Our Expertise</h2>
      <p>With specialists in criminal, civil, corporate, family, and intellectual property law, our team is equipped to handle a diverse range of legal matters with confidence and diligence.</p>
    </div>

    <div class="option-card">
      <h2>Client-Centric Approach</h2>
      <p>We believe in building strong, transparent relationships with our clients. From the first consultation to the resolution of the matter, we ensure you feel heard, informed, and represented at every stage.</p>
    </div>

    <div class="option-card">
      <h2>Our Commitment</h2>
      <p>We are committed to maintaining the highest standards of legal ethics, confidentiality, and professionalism. Your trust is our greatest asset, and we work tirelessly to honor it.</p>
    </div>

    <div class="option-card">
      <h2>Legacy & Vision</h2>
      <p>Founded with the aim to redefine legal service delivery in India, L&OR continues to grow, innovate, and lead with a vision to make legal support more accessible and effective for all.</p>
    </div>

    <div class="option-card">
      <h2>Connect With Us</h2>
      <p>Whether you seek legal advice or simply want to learn more about our work, we welcome you to get in touch. Let’s build a legally secure future together.</p>
    </div>
  </div>

</div>`;

const serviceBtn = document.querySelector('.service');
const aboutBtn = document.querySelector('.about');

const gradient = document.querySelector('.gradient');

serviceBtn.addEventListener('click', () => {
  const existingPanel = gradient.querySelector('.servicetag');
  if (existingPanel) {
    existingPanel.remove();
  }
  else {
    gradient.insertAdjacentHTML('beforeend', servicesHTML);
  }
});
aboutBtn.addEventListener('click', () => {
  const existingPanel = gradient.querySelector('.abouttag');
  if (existingPanel) {
    existingPanel.remove();
  }
  else {
    gradient.insertAdjacentHTML('beforeend', aboutHTML);
  }
});

const chatboxHTML = `
  <div class="chat_box">
    <div class="messages"></div>
    <div class="input_bar_chat_box">
      <input class="chat_input" type="text" placeholder="Elaborate Your issue..." />
      <button class="send_btn"><i class="fa-solid fa-arrow-up"></i></button>
  </div>
</div>`;

const chatBtn = document.querySelector('.cht_btn');
const cBox = document.querySelector('.chat_box_AI');

chatBtn.addEventListener('click', () => {

  if (!document.querySelector('.chat_box')) {
    cBox.innerHTML += chatboxHTML;

    const sendBtn = document.querySelector('.send_btn');
    const inputBox = document.querySelector('.chat_input');
    const messagesDiv = document.querySelector('.messages');

    sendBtn.addEventListener('click', () => {
      const userMessage = inputBox.value.trim();
      if (userMessage !== '') {
        messagesDiv.innerHTML += `<div class="user_msg">${userMessage}</div>`;
        inputBox.value = '';
      }

      fetch('http://localhost:3000/', {
 method: 'POST',
 headers:{
  'Content-type':'application/json'
 },
 body: JSON.stringify({ message: userMessage })
})
.then(res => res.json())
  .then((data)=>{
    messagesDiv.innerHTML += `<div class="ai_msg">${data.reply}</div>`;
  })
    });
  }
});

document.addEventListener('click', (e) => {
  const serviceModal = document.querySelector('.servicetag');
  if (serviceModal && !serviceModal.contains(e.target) && e.target.id !== 'service_btn'){
    serviceModal.remove();
  }
  const aboutModal = document.querySelector('.abouttag');
  if (aboutModal && !aboutModal.contains(e.target) && e.target.id !== 'about_btn'){
    aboutModal.remove();
  }
  const chatModal = document.querySelector('.chat_box');
  if (chatModal && !chatModal.contains(e.target) && e.target.id !== 'chat_btn_AI'){
    chatModal.remove();
  }
});