import Button from "../Button/Button";
import styles from ">/Contact.module.css";
import { MdMessage } from "react-icons/md";


const ContactForm = () => {
    return (
        <section className={styles.container}>
            <div className={styles.contact_form}>
            <Button text="VIA SUPPORT CHAT" icon={<MdMessage fontSize="24px" />} />
            <Button text="VIA CALL" icon={<MdMessage fontSize="24px" />} />

            <form>
                <label htmlFor="name">Name</label>
                <input type="text" name="name" />
            </form>

                
                </div>
                <div className={styles.contact_image}></div>
        </section>
    );
};

export default ContactForm;