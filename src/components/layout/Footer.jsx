import React from 'react'

const Footer = () => {
  return (
    <footer class="py-4 text-center">
        <div class="container">
            <p>&copy; 2025 GUE CYBER LIMITED. All rights reserved.</p>
            <p><a href="#" class="text-decoration-none">Privacy Policy</a> | <a href="#" class="text-decoration-none">Terms of Service</a></p>
            <div class="mt-3">
                {/* <!-- Social Media Links --> */}
                <a href="https://facebook.com" class="mx-2" target="_blank" aria-label="Facebook"><i class="bi bi-facebook text-[24px]" ></i></a>
                <a href="https://twitter.com" class="mx-2" target="_blank" aria-label="Twitter"><i class="bi bi-twitter text-[24px]" ></i></a>
                <a href="https://linkedin.com" class="mx-2" target="_blank" aria-label="LinkedIn"><i class="bi bi-linkedin text-[24px]" ></i></a>
                <a href="https://instagram.com" class="mx-2" target="_blank" aria-label="Instagram"><i class="bi bi-instagram text-[24px]" ></i></a>
            </div>
        </div>
    </footer>
  )
}

export default Footer