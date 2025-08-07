import { FOOTER_CONTACT_INFO, FOOTER_LINKS, SOCIALS } from '@/constants'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <footer className="flexCenter bg-s1 text-white py-10 mt-20">
      <div className="max-w-7xl w-full px-6 flex flex-col gap-14">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row justify-between gap-10">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <Image src="/hilink-logo.svg" alt="Hilink logo" width={74} height={29} />
          </Link>

          {/* Links */}
          <div className="flex flex-wrap gap-12 justify-between md:flex-1">
            {FOOTER_LINKS.map((column) => (
              <FooterColumn key={column.title} title={column.title}>
                <ul className="flex flex-col gap-3 text-gray-300 text-sm">
                  {column.links.map((link) => (
                    <Link href="/" key={link} className="hover:text-white transition">
                      {link}
                    </Link>
                  ))}
                </ul>
              </FooterColumn>
            ))}

            {/* Contact Info */}
            <FooterColumn title={FOOTER_CONTACT_INFO.title}>
              <ul className="flex flex-col gap-3 text-sm text-gray-300">
                {FOOTER_CONTACT_INFO.links.map((link) => (
                  <li key={link.label} className="flex gap-2">
                    <span className="min-w-[80px] font-medium">{link.label}:</span>
                    <span className="text-blue-300">{link.value}</span>
                  </li>
                ))}
              </ul>
            </FooterColumn>

            {/* Social Links */}
            <FooterColumn title={SOCIALS.title}>
                <ul className="flex items-center gap-4 mt-1">
                  {SOCIALS.links.map((social, index) => (
                    <li key={index}>
                      <Link
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:opacity-80 transition-opacity duration-200"
                      >
                        <Image
                          src={social.icon}
                          alt={`social icon ${index + 1}`}
                          width={24}
                          height={24}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </FooterColumn>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gray-700" />

        {/* Bottom Row */}
        <p className="text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Safwan Khan. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

type FooterColumnProps = {
  title: string;
  children: React.ReactNode;
}

const FooterColumn = ({ title, children }: FooterColumnProps) => (
  <div className="flex flex-col gap-4 min-w-[120px]">
    <h4 className="text-white font-semibold text-base">{title}</h4>
    {children}
  </div>
)

export default Footer
