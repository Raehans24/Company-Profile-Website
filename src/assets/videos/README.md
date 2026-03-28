# Video Assets for BJT Company Website

## Hero Section Video

**File**: `bjt-technicians-service.mp4`

**Requirements**:
- Shows BJT technicians servicing electronics (AC, kulkas, washing machines, etc.)
- Professional quality showcasing the team at work
- Duration: 15-30 seconds (will loop)
- Format: MP4 (H.264 codec for broad compatibility)
- Resolution: 1920x1080 (Full HD) minimum
- Optimized for web (compressed but high quality)

**Content Suggestions**:
- Technicians working on air conditioner units
- Refrigerator repair and maintenance
- Washing machine servicing
- Professional tools and equipment in use
- BJT branded uniforms or vehicles
- Clean, well-lit workshop or on-site service

**Fallback Image**: If video fails to load, the system will use the fallback image from `src/assets/images/bjt-technicians-working.jpg`

## Video Optimization Tips

1. **Compression**: Use tools like HandBrake or FFmpeg to compress video while maintaining quality
2. **File Size**: Target 5-10MB for optimal loading performance
3. **Format**: MP4 with H.264 codec for maximum browser compatibility
4. **Aspect Ratio**: 16:9 for standard widescreen display
5. **Audio**: Not needed (video plays muted for autoplay compliance)

## Adding the Video

1. Place your video file in this directory: `src/assets/videos/bjt-technicians-service.mp4`
2. Ensure the file name matches exactly (or update the HeroSection component)
3. Test video playback across different browsers and devices
4. Verify fallback image displays correctly if video fails

## Browser Compatibility

The HeroSection component includes:
- Automatic video support detection
- Graceful fallback to static image
- Error handling for load failures
- Autoplay with muted audio (browser policy compliant)
