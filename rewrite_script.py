from pathlib import Path
categories = [
    ('Nature', [
        ('Morning Dew Landscape','A gentle sunrise over a misty meadow with soft golden light.'),
        ('Forest Pathway Calm','A tranquil forest path lined by tall pines and crisp morning air.'),
        ('Waterfall Serenity','A crystal waterfall pouring into a serene pool framed by lush foliage.'),
        ('Mountain Vista Horizon','A wide mountain ridge basking in warm early morning light for premium warmth.'),
        ('Golden Meadow Reflections','Sunlit grasses shimmer with reflective dew and pastel sky tones.'),
        ('Quiet Lakeside Morning','Blue water and delicate light create a premium lakeside view.'),
        ('Sunlit Forest Canopy','Leafy canopy pierced by beams of sunlight and fine woodland mist.'),
        ('Crystal Creek Flow','A calm creek winds through mossy stones and bright green ferns.'),
        ('Wildflower Panorama','A field of vivid blossoms under an open sky with elegant color.'),
        ('Alpine Ridge Reflection','Clear mountain reflections in a calm high-altitude lake at dawn.'),
        ('Serene Forest Stream','A soft stream meanders through a peaceful forest setting.'),
        ('Autumn Meadow Glow','Falling leaves and warm light craft a premium autumn landscape.'),
        ('Cloudscape Over Peaks','A dramatic mountain skyline with crisp clouds and soft sky shades.'),
        ('Forest Light Study','Sunbeams through trees create a refined forest study of natural light.'),
        ('Spring Meadow Warmth','Soft blossoms bathed in warm light along a gentle slope.'),
        ('Foggy Valley Elegance','An elegant valley wrapped in gentle fog and morning softness.'),
        ('Birch Grove Harmony','A harmony of slender birches and diffused golden light in a premium grove.'),
        ('Emerald Wetland View','A quiet wetland scene shining under a pastel sky glow.'),
        ('Canyon Light Contrast','A rugged canyon illuminated by warm, refined desert light.'),
        ('Highland Mist Horizon','Soft mist rises over highland grasses with premium calm.'),
    ]),
    ('Animals', [
        ('Snow Leopard Focus','A powerful snow leopard captured with soft winter lighting.'),
        ('Golden Eagle Gaze','A golden eagle in flight, sharp wings framed by an open sky.'),
        ('Gentle Dolphin Moment','A graceful dolphin surfaces in clear ocean light with calm energy.'),
        ('Pensive Elephant Portrait','A quiet elephant portrait showing rich texture and natural presence.'),
        ('Arctic Fox Elegance','An arctic fox in crisp snowy surroundings with premium detail.'),
        ('Serene Swan Lake','A swan glides across a reflective lake under calm morning light.'),
        ('Leopard in Motion','A leopard moves across grasslands with confident, powerful grace.'),
        ('Graceful Heron Landing','A heron lands with elegant posture in a misty wetland setting.'),
        ('Playful Otter Pair','Two otters enjoy a playful moment along a quiet riverbank.'),
        ('Portrait of a Stallion','A striking stallion portrait with glossy coat and soft background.'),
        ('Jungle Macaw Vibrance','A tropical macaw displays vivid feathers against lush foliage.'),
        ('Arctic Seal Rest','A serene seal lounges on ice with cool ocean tones around it.'),
        ('Butterfly Petal Landing','A delicate butterfly rests on a blossom lit by soft outdoor light.'),
        ('Cheetah Sprint','A cheetah launches in a powerful run across open plains.'),
        ('Panda Bamboo Calm','A panda enjoys a quiet bamboo grove moment with gentle lighting.'),
        ('Red Fox Twilight','A fox pauses in twilight with alert eyes and warm fur tones.'),
        ('Frosty Owl Watch','A snowy owl perches with patient eyes on a winter branch.'),
        ('Sea Turtle Glide','A sea turtle glides with serene motion through crystal blue water.'),
        ('Raven Sky Silhouette','A raven glides with sleek wings against a soft twilight sky.'),
        ('Lion in Golden Grass','A lion surveys its kingdom from sunlit golden grass.'),
    ]),
    ('Cities', [
        ('Riverside Skyline Mood','A polished city skyline reflecting over a calm river at dusk.'),
        ('Urban Bridge Perspective','A modern bridge leading into a sophisticated city district.'),
        ('Historic Street Glow','A softly lit historic street lined with charming architecture.'),
        ('Downtown Reflection Avenue','A rain-kissed avenue glowing with city lights and polished facades.'),
        ('Metropolitan Highrise Edge','Tall glass towers captured with modern lines and premium detail.'),
        ('City Park Retreat','A lush park intersects metropolitan architecture with clean design.'),
        ('Aerial Urban Geometry','Aerial geometry of city blocks and shadows under white clouds.'),
        ('Seaside City Exchange','A coastal promenade with elegant docks and soft seaside sky.'),
        ('Night Market Motion','An energetic night market alive with color and refined street details.'),
        ('City Square Elegance','A graceful square framed by polished architecture and crisp skies.'),
        ('Subway Entrance Light','A sleek subway entrance contrasted with clean urban design lines.'),
        ('Rooftop Terrace View','A rooftop terrace overlooks a sophisticated city horizon at sunset.'),
        ('Sunset Avenue Layers','Glass facades and soft sunset hues define this premium avenue.'),
        ('Vintage Tram Street','A vintage tram passes elegant urban streets in warm light.'),
        ('Cafe Courtyard Scene','A quaint courtyard cafe scene with stylish city charm.'),
        ('Glass Tower Reflection','A glass tower reflects sky and city with refined modernity.'),
        ('Harbor Boulevard Calm','A calm harbor boulevard glimmers with evening city light.'),
        ('Modern Metro Station','A contemporary metro station showcases architectural precision.'),
        ('Neon Street Life','A neon-lit street pulses with energy and metropolitan atmosphere.'),
        ('Open Plaza Composition','A clean open plaza presents understated city elegance.'),
    ]),
    ('Technology', [
        ('Circuit Board Glow','Close-up of a circuit board with premium blue accent lighting.'),
        ('Modern Workspace Detail','A refined desk setup with sleek devices and soft balance.'),
        ('Data Visualization Interface','A premium data screen with clear modern interface detail.'),
        ('Smartphone Interaction','A polished smartphone interaction captured with clean light.'),
        ('Futuristic Data Stream','A futuristic data stream aesthetic in soft blue tones.'),
        ('Code Workspace Focus','A developer workspace captured with premium polished environment.'),
        ('Touchscreen Data Panel','An elegant touchscreen panel rendered in clear ambient light.'),
        ('Minimal Tech Table','A minimal table with high-end technology accessories and texture.'),
        ('Abstract Code Surface','Close detail of code with premium blue and silver highlights.'),
        ('Data Center Ambience','A controlled data center with sophisticated lighting and depth.'),
        ('Professional Tech Workspace','A sleek workspace with high-end hardware and refined detail.'),
        ('AI Interface Concept','A concept interface view with soft gradients and futuristic form.'),
        ('Robotic Arm Precision','A robotic arm in motion with premium industrial design.'),
        ('Cloud Network Visualization','A cloud network screen with polished data accent visuals.'),
        ('Glass Touch Interface','A glass touch interface glows with subtle, modern interaction light.'),
        ('Digital Command Center','A command center display with premium analytic detail.'),
        ('Sleek Laptop Focus','A sleek laptop captured with soft studio light and clean lines.'),
        ('Design Studio Hardware','A design studio desktop with premium devices and minimal styling.'),
        ('High-Tech Server Rack','A high-tech server rack glows softly in a refined facility.'),
        ('Virtual Reality Portal','A VR portal experience rendered in contemporary tech lighting.'),
    ]),
    ('Travel', [
        ('Coastal Drive Horizon','A scenic coastal drive lined with soft golden shoreline views.'),
        ('Luxury Mountain Retreat','A mountain lodge captures premium travel serenity in crisp air.'),
        ('Historic Coastal Village','A coastal village with clean architecture and polished travel tones.'),
        ('Desert Oasis Escape','A luxurious desert oasis scene with refined travel appeal.'),
        ('Mediterranean Promenade','A bright promenade lined with elegant sea-side destinations.'),
        ('Luxury Train Passage','A luxury train route through stunning landscapes and refined comfort.'),
        ('Seaside Cliff Outlook','A dramatic cliffside outlook with premium sunset colors and calm water.'),
        ('Riverside Boutique Hotel','A boutique hotel by the river reflecting travel elegance.'),
        ('Midnight City Escape','A city skyline captured beneath deep midnight travel skies.'),
        ('Tropical Island Getaway','A tropical island retreat with turquoise water and lush palms.'),
        ('Historic Cliffside Town','A cliffside town evokes refined travel adventure with coastal charm.'),
        ('Golden Sand Dunes','A luxury desert destination with warm glowing dune patterns.'),
        ('Island Harbor View','A serene harbor view on a premium island retreat with luminous sky.'),
        ('Mountain Pass Panorama','A dramatic mountain pass route inviting premium travel exploration.'),
        ('Forest Cabin Retreat','A refined forest cabin retreat nestled among tall pines.'),
        ('City Harbor Sunset','A harbor city at sunset with elegant reflections and calm atmosphere.'),
        ('Ocean Jetty Moment','An ocean jetty extends into soft evening light for luxury travel feel.'),
        ('Coastal Village Pathway','A coastal village pathway curves through polished travel scenery.'),
        ('Desert Road Horizon','A long desert road leads to far-off travel horizons in warm tones.'),
        ('Luxury Beach Escape','A premium beach escape with fine sands and modern seaside light.'),
    ]),
]

lines = ["const galleryData = ["]
count = 0
for cat, items in categories:
    for title, desc in items:
        count += 1
        url = f"https://source.unsplash.com/1200x800/?{cat.lower()}&sig={count}"
        lines.append("  {")
        lines.append(f"    category: '{cat}',")
        lines.append(f"    title: '{title}',")
        lines.append(f"    description: '{desc}',")
        lines.append(f"    imageUrl: '{url}',")
        lines.append("  },")
lines.append("];\n")
with open('script.js', 'w', encoding='utf-8') as f:
    f.write('\n'.join(lines))
    f.write(Path('script.js').read_text(encoding='utf-8').split('];\n',1)[1])
print('wrote', count, 'gallery items')
