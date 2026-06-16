const categories = [
  {
    key: 'Nature',
    query: 'nature',
    items: [
      { title: 'Morning Dew Landscape', description: 'A gentle sunrise over a misty meadow with soft golden light.' },
      { title: 'Forest Pathway Calm', description: 'A tranquil forest path lined by tall pines and crisp morning air.' },
      { title: 'Waterfall Serenity', description: 'A crystal waterfall pouring into a serene pool framed by lush foliage.' },
      { title: 'Mountain Vista Horizon', description: 'A wide mountain ridge basking in warm early morning light.' },
      { title: 'Golden Meadow Reflections', description: 'Sunlit grasses shimmer with reflective dew and pastel sky tones.' },
      { title: 'Quiet Lakeside Morning', description: 'Blue water and delicate light create a premium lakeside view.' },
      { title: 'Sunlit Forest Canopy', description: 'Leafy canopy pierced by beams of sunlight and fine woodland mist.' },
      { title: 'Crystal Creek Flow', description: 'A calm creek winds through mossy stones and bright green ferns.' },
      { title: 'Wildflower Panorama', description: 'A field of vivid blossoms under an open sky with elegant color.' },
      { title: 'Alpine Ridge Reflection', description: 'Clear mountain reflections in a calm high-altitude lake at dawn.' },
      { title: 'Serene Forest Stream', description: 'A soft stream meanders through a peaceful forest setting.' },
      { title: 'Autumn Meadow Glow', description: 'Falling leaves and warm light craft a premium autumn landscape.' },
      { title: 'Cloudscape Over Peaks', description: 'A dramatic mountain skyline with crisp clouds and soft sky shades.' },
      { title: 'Forest Light Study', description: 'Sunbeams through trees create a refined forest study of natural light.' },
      { title: 'Spring Meadow Warmth', description: 'Soft blossoms bathed in warm light along a gentle slope.' },
      { title: 'Foggy Valley Elegance', description: 'An elegant valley wrapped in gentle fog and morning softness.' },
      { title: 'Birch Grove Harmony', description: 'A harmony of slender birches and diffused golden light in a premium grove.' },
      { title: 'Emerald Wetland View', description: 'A quiet wetland scene shining under a pastel sky glow.' },
      { title: 'Canyon Light Contrast', description: 'A rugged canyon illuminated by warm, refined desert light.' },
      { title: 'Highland Mist Horizon', description: 'Soft mist rises over highland grasses with premium calm.' },
    ],
  },
  {
    key: 'Animals',
    query: 'animals',
    items: [
      { title: 'Snow Leopard Focus', description: 'A powerful snow leopard captured with soft winter lighting.' },
      { title: 'Golden Eagle Gaze', description: 'A golden eagle in flight, sharp wings framed by an open sky.' },
      { title: 'Gentle Dolphin Moment', description: 'A graceful dolphin surfaces in clear ocean light with calm energy.' },
      { title: 'Pensive Elephant Portrait', description: 'A quiet elephant portrait showing rich texture and natural presence.' },
      { title: 'Arctic Fox Elegance', description: 'An arctic fox in crisp snowy surroundings with premium detail.' },
      { title: 'Serene Swan Lake', description: 'A swan glides across a reflective lake under calm morning light.' },
      { title: 'Leopard in Motion', description: 'A leopard moves across grasslands with confident, powerful grace.' },
      { title: 'Graceful Heron Landing', description: 'A heron lands with elegant posture in a misty wetland setting.' },
      { title: 'Playful Otter Pair', description: 'Two otters enjoy a playful moment along a quiet riverbank.' },
      { title: 'Portrait of a Stallion', description: 'A striking stallion portrait with glossy coat and soft background.' },
      { title: 'Jungle Macaw Vibrance', description: 'A tropical macaw displays vivid feathers against lush foliage.' },
      { title: 'Arctic Seal Rest', description: 'A serene seal lounges on ice with cool ocean tones around it.' },
      { title: 'Butterfly Petal Landing', description: 'A delicate butterfly rests on a blossom lit by soft outdoor light.' },
      { title: 'Cheetah Sprint', description: 'A cheetah launches in a powerful run across open plains.' },
      { title: 'Panda Bamboo Calm', description: 'A panda enjoys a quiet bamboo grove moment with gentle lighting.' },
      { title: 'Red Fox Twilight', description: 'A fox pauses in twilight with alert eyes and warm fur tones.' },
      { title: 'Frosty Owl Watch', description: 'A snowy owl perches with patient eyes on a winter branch.' },
      { title: 'Sea Turtle Glide', description: 'A sea turtle glides with serene motion through crystal blue water.' },
      { title: 'Raven Sky Silhouette', description: 'A raven glides with sleek wings against a soft twilight sky.' },
      { title: 'Lion in Golden Grass', description: 'A lion surveys its kingdom from sunlit golden grass.' },
    ],
  },
  {
    key: 'Cities',
    query: 'city',
    items: [
      { title: 'Riverside Skyline Mood', description: 'A polished city skyline reflecting over a calm river at dusk.' },
      { title: 'Urban Bridge Perspective', description: 'A modern bridge leading into a sophisticated city district.' },
      { title: 'Historic Street Glow', description: 'A softly lit historic street lined with charming architecture.' },
      { title: 'Downtown Reflection Avenue', description: 'A rain-kissed avenue glowing with city lights and polished facades.' },
      { title: 'Metropolitan Highrise Edge', description: 'Tall glass towers captured with modern lines and premium detail.' },
      { title: 'City Park Retreat', description: 'A lush park intersects metropolitan architecture with clean design.' },
      { title: 'Aerial Urban Geometry', description: 'Aerial geometry of city blocks and shadows under white clouds.' },
      { title: 'Seaside City Exchange', description: 'A coastal promenade with elegant docks and soft seaside sky.' },
      { title: 'Night Market Motion', description: 'An energetic night market alive with color and refined street details.' },
      { title: 'City Square Elegance', description: 'A graceful square framed by polished architecture and crisp skies.' },
      { title: 'Subway Entrance Light', description: 'A sleek subway entrance contrasted with clean urban design lines.' },
      { title: 'Rooftop Terrace View', description: 'A rooftop terrace overlooks a sophisticated city horizon at sunset.' },
      { title: 'Sunset Avenue Layers', description: 'Glass facades and soft sunset hues define this premium avenue.' },
      { title: 'Vintage Tram Street', description: 'A vintage tram passes elegant urban streets in warm light.' },
      { title: 'Cafe Courtyard Scene', description: 'A quaint courtyard cafe scene with stylish city charm.' },
      { title: 'Glass Tower Reflection', description: 'A glass tower reflects sky and city with refined modernity.' },
      { title: 'Harbor Boulevard Calm', description: 'A calm harbor boulevard glimmers with evening city light.' },
      { title: 'Modern Metro Station', description: 'A contemporary metro station showcases architectural precision.' },
      { title: 'Neon Street Life', description: 'A neon-lit street pulses with energy in metropolitan atmosphere.' },
      { title: 'Open Plaza Composition', description: 'A clean open plaza presents understated city elegance.' },
    ],
  },
  {
    key: 'Technology',
    query: 'technology',
    items: [
      { title: 'Circuit Board Glow', description: 'Close-up of a premium circuit board with blue accent lighting.' },
      { title: 'Modern Workspace Detail', description: 'A refined desk setup with sleek devices and soft balance.' },
      { title: 'Data Visualization Interface', description: 'A premium data screen with clear modern interface detail.' },
      { title: 'Smartphone Interaction', description: 'A polished smartphone interaction captured with clean light.' },
      { title: 'Futuristic Data Stream', description: 'A futuristic data stream aesthetic in soft blue tones.' },
      { title: 'Code Workspace Focus', description: 'A developer workspace captured with premium polished environment.' },
      { title: 'Touchscreen Data Panel', description: 'An elegant touchscreen panel rendered in clear ambient light.' },
      { title: 'Minimal Tech Table', description: 'A minimal table with high-end accessories and soft textures.' },
      { title: 'Abstract Code Surface', description: 'Close detail of code with premium blue and silver highlights.' },
      { title: 'Data Center Ambience', description: 'A controlled data center with sophisticated lighting and depth.' },
      { title: 'Professional Tech Workspace', description: 'A sleek workspace with high-end hardware and refined detail.' },
      { title: 'AI Interface Concept', description: 'A concept interface view with soft gradients and futuristic form.' },
      { title: 'Robotic Arm Precision', description: 'A robotic arm in motion with premium industrial design.' },
      { title: 'Cloud Network Visualization', description: 'A cloud network screen with polished data accent visuals.' },
      { title: 'Glass Touch Interface', description: 'A glass touch interface glows with subtle modern interaction light.' },
      { title: 'Digital Command Center', description: 'A command center display with premium analytic detail.' },
      { title: 'Sleek Laptop Focus', description: 'A sleek laptop captured with soft studio light and clean lines.' },
      { title: 'Design Studio Hardware', description: 'A design studio desktop with premium devices and minimal styling.' },
      { title: 'High-Tech Server Rack', description: 'A high-tech server rack glows softly in a refined facility.' },
      { title: 'Virtual Reality Portal', description: 'A VR portal experience rendered in contemporary tech lighting.' },
    ],
  },
  {
    key: 'Travel',
    query: 'travel',
    items: [
      { title: 'Coastal Drive Horizon', description: 'A scenic coastal drive lined with soft golden shoreline views.' },
      { title: 'Luxury Mountain Retreat', description: 'A mountain lodge captures premium travel serenity in crisp air.' },
      { title: 'Historic Coastal Village', description: 'A coastal village with clean architecture and polished travel tones.' },
      { title: 'Desert Oasis Escape', description: 'A luxurious desert oasis scene with refined travel appeal.' },
      { title: 'Mediterranean Promenade', description: 'A bright promenade lined with elegant sea-side destinations.' },
      { title: 'Luxury Train Passage', description: 'A luxury train route through stunning landscapes and refined comfort.' },
      { title: 'Seaside Cliff Outlook', description: 'A dramatic cliffside outlook with premium sunset colors and calm water.' },
      { title: 'Riverside Boutique Hotel', description: 'A boutique hotel by the river reflecting travel elegance.' },
      { title: 'Midnight City Escape', description: 'A city skyline captured beneath a deep midnight travel sky.' },
      { title: 'Tropical Island Getaway', description: 'A tropical island retreat with turquoise water and lush palms.' },
      { title: 'Historic Cliffside Town', description: 'A cliffside town evokes refined travel adventure with coastal charm.' },
      { title: 'Golden Sand Dunes', description: 'A luxury desert destination with warm glowing dune patterns.' },
      { title: 'Island Harbor View', description: 'A serene harbor view on a premium island retreat with luminous sky.' },
      { title: 'Mountain Pass Panorama', description: 'A dramatic mountain pass route inviting premium travel exploration.' },
      { title: 'Forest Cabin Retreat', description: 'A refined forest cabin retreat nestled among tall pines.' },
      { title: 'City Harbor Sunset', description: 'A harbor city at sunset with elegant reflections and calm atmosphere.' },
      { title: 'Ocean Jetty Moment', description: 'An ocean jetty extends into soft evening light for luxury travel feel.' },
      { title: 'Coastal Village Pathway', description: 'A coastal village pathway curves through polished travel scenery.' },
      { title: 'Desert Road Horizon', description: 'A long desert road leads to far-off travel horizons in warm tones.' },
      { title: 'Luxury Beach Escape', description: 'A premium beach escape with fine sands and modern seaside light.' },
    ],
  },
];

const galleryData = [
  { category: 'Nature', title: 'Morning Dew Landscape', description: 'A gentle sunrise over a misty meadow with soft golden light.', imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Nature', title: 'Forest Pathway Calm', description: 'A tranquil forest path lined by tall pines and crisp morning air.', imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Nature', title: 'Waterfall Serenity', description: 'A crystal waterfall pouring into a serene pool framed by lush foliage.', imageUrl: 'waterfall.jpg' },
  { category: 'Nature', title: 'Mountain Vista Horizon', description: 'A wide mountain ridge basking in warm early morning light.', imageUrl: 'vista.jpg' },
  { category: 'Nature', title: 'Golden Meadow Reflections', description: 'Sunlit grasses shimmer with reflective dew and pastel sky tones.', imageUrl: 'https://images.unsplash.com/photo-1472791108553-c9405341e398?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Nature', title: 'Quiet Lakeside Morning', description: 'Blue water and delicate light create a premium lakeside view.', imageUrl: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Nature', title: 'Sunlit Forest Canopy', description: 'Leafy canopy pierced by beams of sunlight and fine woodland mist.', imageUrl: 'sunlit.jpg' },
  { category: 'Nature', title: 'Crystal Creek Flow', description: 'A calm creek winds through mossy stones and bright green ferns.', imageUrl: 'crystal.jpg' },
  { category: 'Nature', title: 'Wildflower Panorama', description: 'A field of vivid blossoms under an open sky with elegant color.', imageUrl: 'wild.webp' },
  { category: 'Nature', title: 'Alpine Ridge Reflection', description: 'Clear mountain reflections in a calm high-altitude lake at dawn.', imageUrl: 'ridge.webp' },
  { category: 'Nature', title: 'Serene Forest Stream', description: 'A soft stream meanders through a peaceful forest setting.', imageUrl: 'sere.jpg' },
  { category: 'Nature', title: 'Autumn Meadow Glow', description: 'Falling leaves and warm light craft a premium autumn landscape.', imageUrl: 'https://images.unsplash.com/photo-1472791108553-c9405341e398?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Nature', title: 'Cloudscape Over Peaks', description: 'A dramatic mountain skyline with crisp clouds and soft sky shades.', imageUrl: 'over.webp' },
  { category: 'Nature', title: 'Forest Light Study', description: 'Sunbeams through trees create a refined forest study of natural light.', imageUrl: 'study.jpg' },
  { category: 'Nature', title: 'Spring Meadow Warmth', description: 'Soft blossoms bathed in warm light along a gentle slope.', imageUrl: 'spring.webp' },
  { category: 'Nature', title: 'Foggy Valley Elegance', description: 'An elegant valley wrapped in gentle fog and morning softness.', imageUrl: 'fogy.jpg' },
  { category: 'Nature', title: 'Birch Grove Harmony', description: 'A harmony of slender birches and diffused golden light in a premium grove.', imageUrl: 'https://images.unsplash.com/photo-1472791108553-c9405341e398?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Nature', title: 'Emerald Wetland View', description: 'A quiet wetland scene shining under a pastel sky glow.', imageUrl: 'wetland.webp' },
  { category: 'Nature', title: 'Canyon Light Contrast', description: 'A rugged canyon illuminated by warm, refined desert light.', imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Nature', title: 'Highland Mist Horizon', description: 'Soft mist rises over highland grasses with premium calm.', imageUrl: 'moutain.jpg' },
  { category: 'Animals', title: 'Snow Leopard Focus', description: 'A powerful snow leopard captured with soft winter lighting.', imageUrl: 'lepord.webp' },
  { category: 'Animals', title: 'Golden Eagle Gaze', description: 'A golden eagle in flight, sharp wings framed by an open sky.', imageUrl: 'egale.webp' },
  { category: 'Animals', title: 'Gentle Dolphin Moment', description: 'A graceful dolphin surfaces in clear ocean light with calm energy.', imageUrl: 'dolphine.webp' },
  { category: 'Animals', title: 'Pensive Elephant Portrait', description: 'A quiet elephant portrait showing rich texture and natural presence.', imageUrl: 'elephant.jpg' },
  { category: 'Animals', title: 'Arctic Fox Elegance', description: 'An arctic fox in crisp snowy surroundings with premium detail.', imageUrl: 'https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Animals', title: 'Serene Swan Lake', description: 'A swan glides across a reflective lake under calm morning light.', imageUrl: 'lake.jpg' },
  { category: 'Animals', title: 'Leopard in Motion', description: 'A leopard moves across grasslands with confident, powerful grace.', imageUrl: 'motion.jpg' },
  { category: 'Animals', title: 'Graceful Heron Landing', description: 'A heron lands with elegant posture in a misty wetland setting.', imageUrl: 'heron.jpg' },
  { category: 'Animals', title: 'Playful Otter Pair', description: 'Two otters enjoy a playful moment along a quiet riverbank.', imageUrl: 'otter.jpg' },
  { category: 'Animals', title: 'Portrait of a Stallion', description: 'A striking stallion portrait with glossy coat and soft background.', imageUrl: 'potrat.jpg' },
  { category: 'Animals', title: 'Jungle Macaw Vibrance', description: 'A tropical macaw displays vivid feathers against lush foliage.', imageUrl: 'https://images.unsplash.com/photo-1525253086316-d0c936c814f8?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Animals', title: 'Arctic Seal Rest', description: 'A serene seal lounges on ice with cool ocean tones around it.', imageUrl: 'seal.jpg' },
  { category: 'Animals', title: 'Butterfly Petal Landing', description: 'A delicate butterfly rests on a blossom lit by soft outdoor light.', imageUrl: 'butterfly.jpg' },
  { category: 'Animals', title: 'Cheetah Sprint', description: 'A cheetah launches in a powerful run across open plains.', imageUrl: 'sprint.jpg' },
  { category: 'Animals', title: 'Panda Bamboo Calm', description: 'A panda enjoys a quiet bamboo grove moment with gentle lighting.', imageUrl: 'panda.jpg' },
  { category: 'Animals', title: 'Red Fox Twilight', description: 'A fox pauses in twilight with alert eyes and warm fur tones.', imageUrl: 'redfox.jpg' },
  { category: 'Animals', title: 'Frosty Owl Watch', description: 'A snowy owl perches with patient eyes on a winter branch.', imageUrl: 'owl.jpg' },
  { category: 'Animals', title: 'Sea Turtle Glide', description: 'A sea turtle glides with serene motion through crystal blue water.', imageUrl: 'turtle.jpg' },
  { category: 'Animals', title: 'Raven Sky Silhouette', description: 'A raven glides with sleek wings against a soft twilight sky.', imageUrl: 'raven.jpg' },
  { category: 'Animals', title: 'Lion in Golden Grass', description: 'A lion surveys its kingdom from sunlit golden grass.', imageUrl: 'lion.jpg' },
  { category: 'Cities', title: 'Riverside Skyline Mood', description: 'A polished city skyline reflecting over a calm river at dusk.', imageUrl: 'riverside.webp' },
  { category: 'Cities', title: 'Urban Bridge Perspective', description: 'A modern bridge leading into a sophisticated city district.', imageUrl: 'urban.avif' },
  { category: 'Cities', title: 'Historic Street Glow', description: 'A softly lit historic street lined with charming architecture.', imageUrl: 'hist.jpg' },
  { category: 'Cities', title: 'Downtown Reflection Avenue', description: 'A rain-kissed avenue glowing with city lights and polished facades.', imageUrl: 'reflection.jpg' },
  { category: 'Cities', title: 'Metropolitan Highrise Edge', description: 'Tall glass towers captured with modern lines and premium detail.', imageUrl: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Cities', title: 'City Park Retreat', description: 'A lush park intersects metropolitan architecture with clean design.', imageUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Cities', title: 'Aerial Urban Geometry', description: 'Aerial geometry of city blocks and shadows under white clouds.', imageUrl: 'https://images.unsplash.com/photo-1467987506553-8f3916508521?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Cities', title: 'Seaside City Exchange', description: 'A coastal promenade with elegant docks and soft seaside sky.', imageUrl: 'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Cities', title: 'Night Market Motion', description: 'An energetic night market alive with color and refined street details.', imageUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Cities', title: 'City Square Elegance', description: 'A graceful square framed by polished architecture and crisp skies.', imageUrl: 'square.jpg' },
  { category: 'Cities', title: 'Subway Entrance Light', description: 'A sleek subway entrance contrasted with clean urban design lines.', imageUrl: 'subway.jpg' },
  { category: 'Cities', title: 'Rooftop Terrace View', description: 'A rooftop terrace overlooks a sophisticated city horizon at sunset.', imageUrl: 'rooftop.jpg' },
  { category: 'Cities', title: 'Sunset Avenue Layers', description: 'Glass facades and soft sunset hues define this premium avenue.', imageUrl: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Cities', title: 'Vintage Tram Street', description: 'A vintage tram passes elegant urban streets in warm light.', imageUrl: 'vintage.jpg' },
  { category: 'Cities', title: 'Cafe Courtyard Scene', description: 'A quaint courtyard cafe scene with stylish city charm.', imageUrl: 'cafe.jpg' },
  { category: 'Cities', title: 'Glass Tower Reflection', description: 'A glass tower reflects sky and city with refined modernity.', imageUrl: 'reflection.jpg' },
  { category: 'Cities', title: 'Harbor Boulevard Calm', description: 'A calm harbor boulevard glimmers with evening city light.', imageUrl: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Cities', title: 'Modern Metro Station', description: 'A contemporary metro station showcases architectural precision.', imageUrl: 'merto.jpg' },
  { category: 'Cities', title: 'Neon Street Life', description: 'A neon-lit street pulses with energy in metropolitan atmosphere.', imageUrl: 'neon.jpg' },
  { category: 'Cities', title: 'Open Plaza Composition', description: 'A clean open plaza presents understated city elegance.', imageUrl: 'open.jpg' },
  { category: 'Technology', title: 'Circuit Board Glow', description: 'Close-up of a premium circuit board with blue accent lighting.', imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Technology', title: 'Modern Workspace Detail', description: 'A refined desk setup with sleek devices and soft balance.', imageUrl: 'workspace.jpg' },
  { category: 'Technology', title: 'Data Visualization Interface', description: 'A premium data screen with clear modern interface detail.', imageUrl: 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Technology', title: 'Smartphone Interaction', description: 'A polished smartphone interaction captured with clean light.', imageUrl: 'smartphone.webp' },
  { category: 'Technology', title: 'Futuristic Data Stream', description: 'A futuristic data stream aesthetic in soft blue tones.', imageUrl: 'stream.webp' },
  { category: 'Technology', title: 'Code Workspace Focus', description: 'A developer workspace captured with premium polished environment.', imageUrl: 'code.webp' },
  { category: 'Technology', title: 'Touchscreen Data Panel', description: 'An elegant touchscreen panel rendered in clear ambient light.', imageUrl: 'touch.jpg' },
  { category: 'Technology', title: 'Minimal Tech Table', description: 'A minimal table with high-end accessories and soft textures.', imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Technology', title: 'Abstract Code Surface', description: 'Close detail of code with premium blue and silver highlights.', imageUrl: 'abstract.jpg' },
  { category: 'Technology', title: 'Data Center Ambience', description: 'A controlled data center with sophisticated lighting and depth.', imageUrl: 'ambi.jpg' },
  { category: 'Technology', title: 'Professional Tech Workspace', description: 'A sleek workspace with high-end hardware and refined detail.', imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Technology', title: 'AI Interface Concept', description: 'A concept interface view with soft gradients and futuristic form.', imageUrl: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Technology', title: 'Robotic Arm Precision', description: 'A robotic arm in motion with premium industrial design.', imageUrl: 'robatic.jpg' },
  { category: 'Technology', title: 'Cloud Network Visualization', description: 'A cloud network screen with polished data accent visuals.', imageUrl: 'cloud.jpg' },
  { category: 'Technology', title: 'Glass Touch Interface', description: 'A glass touch interface glows with subtle modern interaction light.', imageUrl: 'glass.jpg' },
  { category: 'Technology', title: 'Digital Command Center', description: 'A command center display with premium analytic detail.', imageUrl: 'digital.jpg' },
  { category: 'Technology', title: 'Sleek Laptop Focus', description: 'A sleek laptop captured with soft studio light and clean lines.', imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Technology', title: 'Design Studio Hardware', description: 'A design studio desktop with premium devices and minimal styling.', imageUrl: 'studio.jpg' },
  { category: 'Technology', title: 'High-Tech Server Rack', description: 'A high-tech server rack glows softly in a refined facility.', imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Technology', title: 'Virtual Reality Portal', description: 'A VR portal experience rendered in contemporary tech lighting.', imageUrl: 'virtual.jpg' },
  { category: 'Travel', title: 'Coastal Drive Horizon', description: 'A scenic coastal drive lined with soft golden shoreline views.', imageUrl: 'drive.jpg' },
  { category: 'Travel', title: 'Luxury Mountain Retreat', description: 'A mountain lodge captures premium travel serenity in crisp air.', imageUrl: 'retreat.jpg' },
  { category: 'Travel', title: 'Historic Coastal Village', description: 'A coastal village with clean architecture and polished travel tones.', imageUrl: 'costal.jpg' },
  { category: 'Travel', title: 'Desert Oasis Escape', description: 'A luxurious desert oasis scene with refined travel appeal.', imageUrl: 'escape.jpg' },
  { category: 'Travel', title: 'Mediterranean Promenade', description: 'A bright promenade lined with elegant sea-side destinations.', imageUrl: 'medi.jpg' },
  { category: 'Travel', title: 'Luxury Train Passage', description: 'A luxury train route through stunning landscapes and refined comfort.', imageUrl: 'train.jpg' },
  { category: 'Travel', title: 'Seaside Cliff Outlook', description: 'A dramatic cliffside outlook with premium sunset colors and calm water.', imageUrl: 'cliff.jpg' },
  { category: 'Travel', title: 'Riverside Boutique Hotel', description: 'A boutique hotel by the river reflecting travel elegance.', imageUrl: 'river.jpg' },
  { category: 'Travel', title: 'Midnight City Escape', description: 'A city skyline captured beneath a deep midnight travel sky.', imageUrl: 'midnight.jpg' },
  { category: 'Travel', title: 'Tropical Island Getaway', description: 'A tropical island retreat with turquoise water and lush palms.', imageUrl: 'getaway.jpg' },
  { category: 'Travel', title: 'Historic Cliffside Town', description: 'A cliffside town evokes refined travel adventure with coastal charm.', imageUrl: 'town.jpg' },
  { category: 'Travel', title: 'Golden Sand Dunes', description: 'A luxury desert destination with warm glowing dune patterns.', imageUrl: 'golden.jpg' },
  { category: 'Travel', title: 'Island Harbor View', description: 'A serene harbor view on a premium island retreat with luminous sky.', imageUrl: 'harbour.jpg' },
  { category: 'Travel', title: 'Mountain Pass Panorama', description: 'A dramatic mountain pass route inviting premium travel exploration.', imageUrl: 'pass.jpg' },
  { category: 'Travel', title: 'Forest Cabin Retreat', description: 'A refined forest cabin retreat nestled among tall pines.', imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Travel', title: 'City Harbor Sunset', description: 'A harbor city at sunset with elegant reflections and calm atmosphere.', imageUrl: 'sunset.jpg' },
  { category: 'Travel', title: 'Ocean Jetty Moment', description: 'An ocean jetty extends into soft evening light for luxury travel feel.', imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80' },
  { category: 'Travel', title: 'Coastal Village Pathway', description: 'A coastal village pathway curves through polished travel scenery.', imageUrl: 'pathway.jpg' },
  { category: 'Travel', title: 'Desert Road Horizon', description: 'A long desert road leads to far-off travel horizons in warm tones.', imageUrl: 'desert.jpg' },
  { category: 'Travel', title: 'Luxury Beach Escape', description: 'A premium beach escape with fine sands and modern seaside light.', imageUrl: 'lux.jpg' },
];

const galleryGrid = document.getElementById('galleryGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const browseButton = document.getElementById('browseButton');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDescription = document.getElementById('lightboxDescription');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const lightboxClose = document.getElementById('lightboxClose');

let currentIndex = 0;
let autoAdvanceTimer = null;

function createCard(item, index) {
  const card = document.createElement('article');
  card.className = 'card';
  card.dataset.category = item.category;
  card.dataset.index = index;

  card.innerHTML = `
    <div class="card-image-wrap">
      <img src="${item.imageUrl}" alt="${item.title}" loading="lazy">
      <div class="card-overlay"></div>
    </div>
    <div class="card-meta">
      <span class="card-category">${item.category}</span>
      <h3 class="card-title">${item.title}</h3>
      <p class="card-description">${item.description}</p>
    </div>
  `;

  card.addEventListener('click', () => openLightbox(index));
  return card;
}

function renderGallery(items) {
  galleryGrid.innerHTML = '';
  items.forEach((item, index) => galleryGrid.appendChild(createCard(item, index)));
}

function updateFilter(activeFilter) {
  filterButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.filter === activeFilter);
  });

  const cards = galleryGrid.querySelectorAll('.card');
  cards.forEach((card) => {
    const matches = activeFilter === 'All' || card.dataset.category === activeFilter;
    card.style.display = matches ? 'grid' : 'none';
    card.style.opacity = matches ? '1' : '0';
    card.style.transform = matches ? 'translateY(0)' : 'translateY(18px)';
    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  });
}

function openLightbox(index) {
  currentIndex = index;
  const item = galleryData[currentIndex];
  lightboxImage.src = item.imageUrl;
  lightboxImage.alt = item.title;
  lightboxTitle.textContent = item.title;
  lightboxDescription.textContent = item.description;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  lightboxImage.classList.remove('clear');
  void lightboxImage.offsetWidth;
  setTimeout(() => lightboxImage.classList.add('clear'), 100);
  startAutoAdvance();
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  stopAutoAdvance();
}

function showImage(index) {
  currentIndex = (index + galleryData.length) % galleryData.length;
  const item = galleryData[currentIndex];
  lightboxImage.classList.remove('clear');
  setTimeout(() => {
    lightboxImage.src = item.imageUrl;
    lightboxImage.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxDescription.textContent = item.description;
    void lightboxImage.offsetWidth;
    lightboxImage.classList.add('clear');
  }, 120);
}

function showPrevious() {
  showImage(currentIndex - 1);
  restartAutoAdvance();
}

function showNext() {
  showImage(currentIndex + 1);
  restartAutoAdvance();
}

function startAutoAdvance() {
  stopAutoAdvance();
  autoAdvanceTimer = setInterval(() => showImage(currentIndex + 1), 5000);
}

function stopAutoAdvance() {
  if (autoAdvanceTimer) {
    clearInterval(autoAdvanceTimer);
    autoAdvanceTimer = null;
  }
}

function restartAutoAdvance() {
  startAutoAdvance();
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    updateFilter(button.dataset.filter);
  });
});

browseButton.addEventListener('click', () => {
  document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
});

lightboxClose.addEventListener('click', closeLightbox);
prevBtn.addEventListener('click', showPrevious);
nextBtn.addEventListener('click', showNext);

window.addEventListener('keydown', (event) => {
  if (!lightbox.classList.contains('open')) return;
  if (event.key === 'ArrowLeft') {
    showPrevious();
  }
  if (event.key === 'ArrowRight') {
    showNext();
  }
  if (event.key === 'Escape') {
    closeLightbox();
  }
});

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

renderGallery(galleryData);
updateFilter('All');
