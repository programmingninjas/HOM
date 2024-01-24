import { useState, useEffect } from 'react';
import { FaUser } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { createProfile } from '../features/profiles/profileSlice';
import { loadStripe } from '@stripe/stripe-js';
import { v4 as uuidv4 } from 'uuid';

function CreateProfile() {
    const [formData, setFormData] = useState({
        first_name: '',
        middle_name: '',
        last_name: '',
        title: '',
        relationship: '',
        headline: '',
        bio: '',
        birth_date: '',
        death_date: '',
        city: '',
        state: '',
        quote: '',
    });

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { first_name, middle_name, last_name, title, relationship, headline, bio, birth_date, death_date, city, state, quote } = formData;

    useEffect(() => {
        if (localStorage.getItem('formData')) {
            const storedFormData = localStorage.getItem('formData');
            if (storedFormData) {
                try {
                    const parsedFormData = JSON.parse(storedFormData);
                    setFormData(parsedFormData);
                } catch (error) {
                    console.error('Error parsing stored formData:', error);
                }
            }
        }
    }, []);

    useEffect(() => {
        if (localStorage.getItem('clientId')) {
            const clientId = localStorage.getItem('clientId');
            if (formData.first_name.length===0)return;
            fetch('https://hom-backend.vercel.app/api/payment-status/' + clientId)
                .then(response => response.json())
                .then(data => {
                    console.log(data);
                    if (data.paymentStatus === true){
                       dispatch(createProfile(formData))
                       navigate('/profiles')
                    }
                    else{
                        toast.error("Payment Failed");
                    }
                    localStorage.removeItem('formData');
                    localStorage.removeItem('clientId');
                })
                .catch(error => console.error('Error:', error));
        }
    }, [formData,dispatch,navigate]);
    

    const makePayment = async () => {
        const client_reference_id = uuidv4();
        localStorage.setItem('clientId', client_reference_id);
        localStorage.setItem('formData', JSON.stringify(formData));
        const stripe = await loadStripe('pk_test_51LsJotSB8P98qa61jdCK3DCRC6856ec3tFSEjmOwsoWM20FmruQ0CcS3gMuub3ydkxGdlja0jwzzSrOyCEJgIGfz00AGdq9vGD');
        const headers = {
            'Content-Type': 'application/json',
        };
        const response = await fetch('https://hom-backend.vercel.app/api/create-checkout-session', {
            method: 'POST',
            headers: headers,
            body: JSON.stringify({
                client_reference_id: client_reference_id
            }),
        });

        const session = await response.json();

        const result = stripe.redirectToCheckout({
            sessionId: session.id,
        });

        if (result.error) {
            toast.error(result.error);
        }
    };

    const onChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        if (first_name && last_name && title && relationship && bio && birth_date && death_date && city && state && quote) {
            await makePayment()
        } else {
            toast.error('Fill all the required fields.');
        }
    };
    return (
        <>
            <div className='container my-5 pt-5'>
                <section className='form d-flex flex-column justify-content-evenly login-container'>
                    <h1 className='text-center'>
                        <FaUser /> Create Profile
                    </h1>
                    <form onSubmit={onSubmit}>
                        <div className='row mt-5'>
                            <div className='form-group col-md-4'>
                                <label htmlFor="first_name" className="form-label">First Name</label>
                                <input type='text' className='form-control' id='first_name' name='first_name' value={first_name} placeholder='First Name' onChange={onChange} />
                            </div>
                            <div className='form-group col-md-4'>
                                <label htmlFor="middle_name" className="form-label">Middle Name</label>
                                <input type='text' className='form-control' id='middle_name' name='middle_name' value={middle_name} placeholder='Middle Name' onChange={onChange} />
                            </div>
                            <div className='form-group col-md-4'>
                                <label htmlFor="last_name" className="form-label">Last Name</label>
                                <input type='text' className='form-control' id='last_name' name='last_name' value={last_name} placeholder='Last Name' onChange={onChange} />
                            </div>
                        </div>
                        <div className='row'>
                            <div className='form-group col-md-6'>
                                <label htmlFor="title" className="form-label">Title</label>
                                <input type='text' className='form-control' id='title' name='title' value={title} placeholder='Title' onChange={onChange} />
                            </div>
                            <div className='form-group col-md-6'>
                                <label htmlFor="relationship" className="form-label">Relationship</label>
                                <input type='text' className='form-control' id='relationship' name='relationship' value={relationship} placeholder='Relationship' onChange={onChange} />
                            </div>
                        </div>
                        <div className='form-group'>
                            <label htmlFor="headline" className="form-label">Headline</label>
                            <input type='text' className='form-control' id='headline' name='headline' value={headline} placeholder='In loving memory of...' onChange={onChange} />
                            <div id="headlineinfo" className="form-text">This headline is the one that shows above the name of the person. If this field is null, this won’t be added.</div>
                        </div>
                        <div className='form-group'>
                            <label htmlFor="bio" className="form-label">Bio</label>
                            <input type='text' className='form-control' id='bio' name='bio' value={bio} placeholder='Bio' onChange={onChange} />
                            <div className='form-text'>About the deceased</div>
                        </div>
                        <div className='row'>
                            <div className='form-group col-md-6'>
                                <label htmlFor="birth_date" className="form-label">Birth Date</label>
                                <input type='text' className='form-control' id='birth_date' name='birth_date' value={birth_date} placeholder='dd-mm-yyyy' onChange={onChange} />
                            </div>
                            <div className='form-group col-md-6'>
                                <label htmlFor="death_date" className="form-label">Death date</label>
                                <input type='text' className='form-control' id='death_date' name='death_date' value={death_date} placeholder='dd-mm-yyyy' onChange={onChange} />
                            </div>
                        </div>
                        <div className='row'>
                            <div className='form-group col-md-6'>
                                <label htmlFor="city" className="form-label">City</label>
                                <input type='text' className='form-control' id='city' name='city' value={city} placeholder='City' onChange={onChange} />
                            </div>
                            <div className='form-group col-md-6'>
                                <label htmlFor="state" className="form-label">State</label>
                                <input type='text' className='form-control' id='state' name='state' value={state} placeholder='State' onChange={onChange} />
                            </div>
                        </div>
                        <div className='form-group'>
                            <label htmlFor="quote" className="form-label">Quote</label>
                            <input type='text' className='form-control' id='quote' name='quote' value={quote} placeholder="&quot; Don't cry because it's over, Smile because it happened. &quot; - Ayan Khan" onChange={onChange} />
                            <div className='form-text'>This quote is the one that shows below the name of the person. If this field is null, this won’t be added.</div>
                        </div>
                        <div className='form-group text-center'>
                            <button type='submit' className='btn btn-warning'>Create</button>
                        </div>
                    </form>
                </section>
            </div>
        </>
    )
}

export default CreateProfile
