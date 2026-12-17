
import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='bg-slate-950 text-white pt-14 pb-6 mt-20'>

      <div className='max-w-7xl mx-auto px-6'>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10'>

          {/* Logo & About */}
          <div>
            <Link to='/' className='inline-block'>
              <h2 className='text-3xl font-bold'>
                Job<span className='text-blue-500'>Portal</span>
              </h2>
            </Link>

            <p className='text-slate-400 text-sm leading-7 mt-5'>
              Find your dream job and take the next step in your career.
              Connect with top companies and explore exciting opportunities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className='text-lg font-semibold mb-5'>Quick Links</h3>

            <ul className='space-y-3 text-slate-400 text-sm'>
              <li><Link to='/' className='hover:text-blue-400 transition'>Home</Link></li>
              <li><Link to='/jobs' className='hover:text-blue-400 transition'>Browse Jobs</Link></li>
              <li><Link to='/browse' className='hover:text-blue-400 transition'>Browse Companies</Link></li>
              <li><Link to='/login' className='hover:text-blue-400 transition'>Login</Link></li>
              <li><Link to='/signup' className='hover:text-blue-400 transition'>Create Account</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className='text-lg font-semibold mb-5'>Contact Us</h3>

            <ul className='space-y-4 text-slate-400 text-sm'>
              <li>✉ support@jobportal.com</li>
              <li>☎ +91 98765 43210</li>
              <li>⌖ India</li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className='text-lg font-semibold mb-5'>Follow Us</h3>

            <p className='text-slate-400 text-sm leading-6 mb-5'>
              Stay connected with us for the latest job updates and career opportunities.
            </p>

            <a
              href='https://www.linkedin.com'
              target='_blank'
              rel='noreferrer'
              className='inline-block text-sm font-medium text-blue-400 hover:text-blue-300 transition'
            >
              Connect with us on LinkedIn →
            </a>
          </div>

        </div>

        {/* Bottom Section */}
        <div className='border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4'>

          <p className='text-sm text-slate-500 text-center'>
            © {new Date().getFullYear()} JobPortal. All rights reserved.
          </p>

          <p className='text-sm text-slate-500'>
            Designed with ❤️ for your career growth.
          </p>

        </div>

      </div>
    </footer>
  )
}

export default Footer
