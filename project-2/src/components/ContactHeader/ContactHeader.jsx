const ContactHeader = () => {
  return <div>
    <h1>CONTACT US</h1>
    <p>LET’S CONNECT: WE’RE HERE TO HELP, AND WE’D LOVE TO HEAR FROM YOU! WHETHER YOU HAVE A QUESTION, COMMENT, OR JUST WANT TO CHAT , YOU CAN REACH OUT TO US THROUGH THE CONTACT FORM OF THIS PAGE, OR BY PHONE, EMAIL, OR SOCIAL MEDIA. </p>

        <div className="Frame 5.png"></div>
        <img src="/images/Frame 5.png" alt="Frame 5.png" />

        <form>
                <label htmlFor="name">Name </label>
                <input type="text" name="name" />
            </form>

            <form>
                <label htmlFor="email">Email </label>
                <input type="text" email="email" />
            </form>

            <button>
                <label htmlFor="name">TEXT -    </label>
                <input type="text" name="name" />
            </button>

            <div className="hero-btn" >
        <button> Submit </button>
        </div>

        <div className="Service 24_7-pana 1.svg"></div>
        <img src="/images/Service 24_7-pana 1.svg" alt="Service 24_7-pana 1.svg" />



        
    
</div>
}
export default ContactHeader
