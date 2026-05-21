'use client';

import { useTranslations } from "next-intl";
import { useParams } from 'next/navigation';
import { useState } from 'react';

export default function Contact() {
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations('ContactPage');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div style={{ padding: '20px', border: '2px solid purple' }}>
      <h1>{t('title')}</h1>
      <p><strong>{t('description')}</strong></p>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginTop: '30px' }}>
        {/* Contact Form */}
        <div>
          <h2>Contact Form</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label htmlFor="name" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                {t('form.name')}:
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder={t('form.namePlaceholder')}
                required
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  fontSize: '14px'
                }}
              />
            </div>
            
            <div>
              <label htmlFor="email" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                {t('form.email')}:
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder={t('form.emailPlaceholder')}
                required
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  fontSize: '14px'
                }}
              />
            </div>
            
            <div>
              <label htmlFor="subject" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                {t('form.subject')}:
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder={t('form.subjectPlaceholder')}
                required
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  fontSize: '14px'
                }}
              />
            </div>
            
            <div>
              <label htmlFor="message" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                {t('form.message')}:
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder={t('form.messagePlaceholder')}
                required
                rows={5}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  fontSize: '14px',
                  resize: 'vertical'
                }}
              />
            </div>
            
            <button
              type="submit"
              style={{
                padding: '12px 24px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '16px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              {t('form.submit')}
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div>
          <h2>Contact Information</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>{t('info.address')}</h3>
              <p style={{ margin: '0', color: '#666' }}>{t('info.addressValue')}</p>
            </div>
            
            <div>
              <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>{t('info.phone')}</h3>
              <p style={{ margin: '0', color: '#666' }}>{t('info.phoneValue')}</p>
            </div>
            
            <div>
              <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>{t('info.email')}</h3>
              <p style={{ margin: '0', color: '#666' }}>{t('info.emailValue')}</p>
            </div>
          </div>
        </div>
      </div>
      
      <hr style={{ margin: '30px 0' }} />
      <div>
        <p><strong>Locale from URL:</strong> {locale}</p>
      </div>
    </div>
  );
}
