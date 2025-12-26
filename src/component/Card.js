import Carditem from './Carditem';
import './Card.css';
function Card () {

    return(
        <div className='cards'>
            <h1></h1>
            <div className='cards__container'>
              <div className='cards__wrapper'>
                <ul className='cards__items'>
                    <Carditem
                    src="images/img-4.jpg"
                    text="first picture caption"
                    label='adventure'
                    path='/services'
                    />
                    <Carditem
                    src="images/img-5.jpg"
                    text="second picture caption"
                    label='adventure'
                    path='/services'
                    />
                    <Carditem
                    src="images/img-6.jpg"
                    text="third picture caption"
                    label='adventure'
                    path='/services'
                    />
                </ul>
                          <ul className='cards__items'>
                    <Carditem
                    src="images/img-7.jpg"
                    text="fourth picture caption"
                    label='adventure'
                    path='/services'
                    />
                    <Carditem
                    src="images/img-8.jpg"
                    text="fifth picture caption"
                    label='adventure'
                    path='/services'
                    />
                </ul>
              </div>
            </div>
        </div>
    )
}

export default Card;
