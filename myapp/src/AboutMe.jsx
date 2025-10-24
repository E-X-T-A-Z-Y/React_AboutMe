export default function AboutMe() {
  return (
    <div className="page about-me fade-in">
      <div className="about-header">
        <img src="/PXL_20250713_164752757.jpg" alt="" className="about-avatar" />
        <div>
          <h1>Привіт, я Ілля!</h1>
          <p className="lead"> Я -- розробник програмного забезпечення, який створю зручні,
            ефективні та сучасні рішення. Мене захлоплює світ технологій, де
            кожен рядок коду може змінти спосіб, як працює система або сайт.
          </p>

          <div className="contacts">
            <a href="" className="contact-link">kotfizik2018@gmail.com</a>
            <span className="contact-sep">\</span>
            <a href="" className="contact-link">+380 66 805 4322</a>
          </div>
        </div>
      </div>
      <h2>Про мене</h2>
      <ul className="facts">
        <li>Пишу на JavaScript, C++ і поступово розширюю стек технологій</li>
        <li>Розробляю програмне забеспечення з увагою до деталей і стабільності</li>
        <li>Ціную логіку, структуру й чистоту коду</li>
      </ul>

      <h2>Навички</h2>
      <div className="skills">
        <span className="skill">C++</span>
        <span className="skill">Python</span>
        <span className="skill">JavaScript</span>
        <span className="skill">React</span>
        <span className="skill">HTML</span>
        <span className="skill">CSS</span>
        <span className="skill">Git</span>
      </div>

      <h2>Мета</h2>
      <p>
        Стати сильним розробником програмного забезпечення, який створює не просто код,
        а рішення, що допомагають людям і бізнесу. Хочу розвивати власні проєкти й
        працювати над інноваційними продуктами.
      </p>

      <blockquote>
        “Код — це не просто інструкції для комп’ютера, а спосіб мислення та самовираження.”
      </blockquote>

    </div>
  )
}