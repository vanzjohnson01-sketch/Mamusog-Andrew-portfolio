import heroProfileOne from '../../pictures/profile/Optional transparent cutout/Optional transparent cutout.jpg'
import heroProfileTwo from '../../pictures/profile/Small profileavatar/Small profileavatar.jpg'
import heroProfileThree from '../../pictures/profile/Main heroprofile photo/profile photo.jpg'
import heroBackground from '../../pictures/background/Hero background/download.jpg'
import aboutBackground from '../../pictures/background/About section background/About section photo 2.png'
import contactBackground from '../../pictures/background/Contact background/download.jpg'
import filmGrain from '../../pictures/background/Film grain overlay/download (1).jpg'

export const heroProfileImages = [
  { id: 'hero-profile-1', src: heroProfileOne, alt: 'Portrait of Lizandro Mamusog, photo 1' },
  { id: 'hero-profile-2', src: heroProfileTwo, alt: 'Portrait of Lizandro Mamusog, photo 2' },
  { id: 'hero-profile-3', src: heroProfileThree, alt: 'Portrait of Lizandro Mamusog, photo 3' },
]

export const backgroundImages = {
  hero: heroBackground,
  about: aboutBackground,
  contact: contactBackground,
  grain: filmGrain,
}

export const openGraphImage = heroBackground
