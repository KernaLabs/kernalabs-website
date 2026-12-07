import { IMAGE_SIZES, getImageType } from './imageConfig';

describe('getImageType', () => {
  test.each([
    ['/images/team/members/Amit Deshwar.jpg', 'team'],
    ['/images/logos/media/endpoint-text-logo.png', 'media'],
    ['/images/logos/institutions/google-text-logo.png', 'logo'],
    ['/images/backgrounds/swirl.jpg', 'hero'],
    ['/images/app/Logo192.png', 'default'],
  ])('%s -> %s', (src, type) => {
    expect(getImageType(src)).toBe(type);
    expect(IMAGE_SIZES[type]).toBeDefined();
  });
});
