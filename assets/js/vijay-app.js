/* Vijay Electronics Unnao - Main Interactive Catalog, Search, Modal & WhatsApp Inquiry Logic */
var productDatabase = {
    'p1': {
        name: 'Full Color Ranginview 5MP Bullet Camera',
        code: 'PT-HTH70F0E-WPFM',
        category: 'HD-TVI Surveillance',
        image: 'assets/images/thumbs/camera-bullet.webp',
        highlights: [
            '5 Megapixel Ultra High Definition Imaging (2560 x 1944)',
            'Color Night Vision with Warm Light Illumination (up to 30 Meters)',
            'Rugged IP67 Weatherproof Metal Casing for Harsh Outdoor Weather',
            'Built-in High Fidelity Microphone for Audio Recording over Coaxial',
            'Digital Wide Dynamic Range (DWDR) & 3D Digital Noise Reduction'
        ],
        specs: {
            res: '5 Megapixel Ultra HD (2560 x 1944 pixels)',
            sensor: '1/2.8" Progressive Scan Color CMOS',
            ir: '30 Meters Full Color Night Range (0.0005 Lux @ F1.0)',
            lens: '2.8mm / 3.6mm Wide Angle Fixed Lens',
            housing: 'IP67 Weatherproof Solid Aluminum Metal Body',
            power: '12V DC ± 25%, Max 4.2 Watts'
        }
    },
    'p2': {
        name: 'Indoor HD Audio Dome Camera 2MP/5MP',
        code: 'PT-HTD702E-NTPFM',
        category: 'HD-TVI Surveillance',
        image: 'assets/images/thumbs/camera-dome.webp',
        highlights: [
            'Full HD 1080p / 5MP High Resolution for Offices, Homes & Stores',
            'Smart IR Infrared Night Vision up to 20 Meters in Total Darkness',
            'Wide Angle 2.8mm Lens capturing entire room with zero blind spots',
            'Integrated High Sensitivity Microphone over same coaxial cable',
            'Sleek, compact dome design suitable for ceiling and wall mounting'
        ],
        specs: {
            res: '2MP (1920x1080) / 5MP (2560x1944)',
            sensor: 'High Performance Optical CMOS Sensor',
            ir: '20 Meters Smart IR with Auto Cut Filter (ICR)',
            lens: '2.8mm Wide Angle (103° Field of View)',
            housing: 'Durable Impact Resistant ABS Dome Housing',
            power: '12V DC ± 15%, Max 3.5 Watts'
        }
    },
    'p3': {
        name: '32x Optical Zoom PTZ Speed Dome 4K',
        code: 'PT-NPZE47A32WN-DPBW',
        category: 'Network IP Camera',
        image: 'assets/images/thumbs/camera-ptz.webp',
        highlights: [
            '360° Endless High Speed Pan & -15° to 90° Auto-Flip Tilt Control',
            'Powerful 32x Optical Zoom with Instant Auto-Focus Mechanism',
            '150 Meter Long Range Laser Smart IR Night Vision',
            'AI Deep Learning Human & Vehicle Auto-Tracking with Siren Warning',
            'PoE+ (802.3at) Power Supply & MicroSD Storage up to 256GB'
        ],
        specs: {
            res: '4K UHD / 4MP Real-Time (60fps)',
            sensor: '1/2.8" Ultra-Low Light CMOS',
            ir: '150 Meters Ultra Long Distance Laser IR',
            lens: '4.8mm to 153mm (32x Motorized Optical Zoom)',
            housing: 'IP66 Weatherproof, IK10 Vandal-Proof Metal Casing',
            power: 'PoE+ (802.3at) or 24V AC, Max 30W'
        }
    },
    'p4': {
        name: '4K 8MP AI Full-Color Network IP Camera',
        code: 'PT-NC348P3-FPD2',
        category: 'Network IP Camera',
        image: 'assets/images/thumbs/camera-color.webp',
        highlights: [
            'True 4K 8MP Ultra High Resolution (3840 x 2160 pixels)',
            'F1.0 Super Aperture Lens for Color Night Imaging in Low Light',
            'Built-in AI Deep Learning: Human & Vehicle Perimeter Classification',
            'Two-Way Audio with Integrated Microphone and High-Decibel Speaker',
            'H.265+ Smart Codec saving over 80% bandwidth and storage space'
        ],
        specs: {
            res: '8 Megapixel 4K UHD (3840 x 2160 pixels)',
            sensor: '1/1.8" Progressive Scan Advanced CMOS',
            ir: '40 Meters Warm White Light ColorVu Night Range',
            lens: '2.8mm / 4mm Super F1.0 Aperture Lens',
            housing: 'IP67 Weatherproof Metal Housing',
            power: 'PoE (802.3af) or 12V DC, Max 7.5W'
        }
    },
    'p5': {
        name: '4/8/16/32 Channel Hybrid DVR & 4K NVR',
        code: 'PT-NRAS2A16-K1D',
        category: 'Recorders & Storage',
        image: 'assets/images/thumbs/nvr-dvr.webp',
        highlights: [
            '5-in-1 Hybrid Compatibility: Supports HD-TVI, AHD, CVI, CVBS & IP',
            'Simultaneous 4K HDMI Output and 1080p VGA Output',
            'Compatible Mobile App Support for Android & iPhone (verify exact recorder model)',
            'Supports up to 10TB Surveillance Grade SATA Hard Disk Drives',
            'Smart Motion Detection 2.0 with Human/Vehicle search playback'
        ],
        specs: {
            res: 'Encodes up to 8MP / 4K Ultra HD',
            sensor: 'Dual Gigabit Processor, H.265+ Compression',
            ir: 'N/A (Central Video Recording System)',
            lens: 'Multi-Screen HDMI (3840x2160) & VGA (1920x1080)',
            housing: '1U / 1.5U Standard 19" Rack Mountable Metal Chassis',
            power: '12V DC Adapter Included, Max 15W without HDD'
        }
    },
    'p6': {
        name: 'AI Face Recognition & Attendance Terminal',
        code: 'PT-AST673FT-DFXW',
        category: 'Access Control',
        image: 'assets/images/thumbs/face-terminal.webp',
        highlights: [
            '0.2 Second High Speed Touchless Face Recognition at up to 2 Meters',
            'Deep Learning Anti-Spoofing Algorithm (rejects photo and video fraud)',
            'Massive Capacity: 3,000 Face Profiles & 150,000 Attendance Logs',
            'Complete Door Lock Relay Controller & Free Attendance Management Software',
            'Built-in WiFi, TCP/IP Network Port & USB Flash Drive Data Export'
        ],
        specs: {
            res: 'Dual 2MP Wide-Angle Optical Lenses',
            sensor: '4.3-inch Capacitive Full Touchscreen Display',
            ir: 'Infrared & White Light Complementary Illumination',
            lens: 'Wide-angle Anti-Distortion Dual Camera',
            housing: 'Wall / Desktop Turnstile Mountable ABS + Glass',
            power: '12V DC 2A Regulated Power Supply'
        }
    },
    'p7': {
        name: '4 / 8 / 16 Port Gigabit CCTV PoE Switch',
        code: 'PT-PS132A32GC1',
        category: 'CCTV Network Gear',
        image: 'assets/images/thumbs/switch-poe.webp',
        highlights: [
            'IEEE 802.3af/at Standard supplying up to 30W Power per RJ45 Port',
            '250 Meter Ultra Long Distance Transmission Mode with Dip Switch',
            'Built-in AI Watchdog: Automatically reboots frozen cameras',
            '6KV Professional Surge & Lightning Protection on all Ports',
            'Dual Gigabit Uplink Ports for seamless NVR and Router Connection'
        ],
        specs: {
            res: '10/100/1000 Mbps Gigabit High Speed Switching',
            sensor: 'Non-blocking High Bandwidth Switching Fabric',
            ir: 'N/A (Network Infrastructure Hardware)',
            lens: 'Auto MDI/MDIX on all RJ45 Ports',
            housing: 'Heavy Duty Galvanized Steel Metal Case',
            power: 'Internal 100-240V AC Power, 65W to 250W Total Budget'
        }
    },
    'p8': {
        name: '360° Pan-Tilt Smart WiFi Home Camera',
        code: 'PT-WIFI360-SMART',
        category: 'Smart WiFi Home Security',
        image: 'assets/images/thumbs/camera-dome.webp',
        highlights: [
            '100% Wireless WiFi Connection - No DVR, No Complex Wiring Needed',
            'Full 360° Horizontal Pan & 90° Vertical Tilt controlled from Phone',
            'Two-Way Audio Talk: Speak and Listen in real-time from anywhere',
            'Smart Auto Motion Tracking: Follows moving intruder across room',
            'Supports up to 256GB MicroSD Card Local Storage (depends on bitrate & hours)'
        ],
        specs: {
            res: '3 Megapixel 2K Super HD Clarity',
            sensor: '1/3" High Definition CMOS Sensor',
            ir: '10 Meters Smart Infrared Night Vision',
            lens: '3.6mm Wide Angle Lens with 355° Pan Coverage',
            housing: 'Compact Aesthetic Tabletop / Ceiling Mountable Housing',
            power: '5V Micro-USB / Type-C Power Adapter (Included)'
        }
    },
    'p9': {
        name: 'Complete 4-Camera Full HD Surveillance Kit',
        code: 'VJ-4CAM-KIT-UNNAO',
        category: 'Complete CCTV Kits',
        image: 'assets/images/rangeofproducts.png',
        highlights: [
            'Complete Ready-to-Install Security Combo for Homes, Shops & Offices',
            'Includes 4x High Definition Night Vision Cameras (2 Bullet + 2 Dome)',
            'Includes 1x 4-Channel Hybrid DVR with Free Smartphone Live App',
            'Includes 1x 1TB Surveillance Hard Disk & 4-Port SMPS Power Supply',
            'Includes 90 Meters 3+1 Pure Copper Cable, BNC & DC Connectors + Setup'
        ],
        specs: {
            res: '1080p Full HD Video Recording & Live Display',
            sensor: 'Complete Integrated Surveillance Architecture',
            ir: '20-30 Meters Day & Night Coverage per Camera',
            lens: 'Complete Setup Kit with all installation accessories',
            housing: 'Weatherproof Outdoor & Indoor Enclosures',
            power: 'Centralized 4-Port 12V 5A Power Supply Included'
        }
    }
};

function openProductModal(prodId, targetTab) {
    var data = productDatabase[prodId] || productDatabase['p1'];
    $('#specsModalTitle').text(data.name);
    $('#specsModalName').text(data.name);
    $('#specsModalCat').text(data.category);
    $('#specsModalCode').text(data.code);
    $('#specsModalImg').attr('src', data.image).attr('alt', data.name);
    $('#modalFormProduct').val(data.name + ' (' + data.code + ')');

    var hlHtml = '';
    data.highlights.forEach(function (item) {
        hlHtml += '<li><i class="fas fa-check text-success mr-2"></i> ' + item + '</li>';
    });
    $('#specsModalHighlights').html(hlHtml);

    $('#specRes').text(data.specs.res);
    $('#specSensor').text(data.specs.sensor);
    $('#specIR').text(data.specs.ir);
    $('#specLens').text(data.specs.lens);
    $('#specHousing').text(data.specs.housing);
    $('#specPower').text(data.specs.power);

    if (targetTab === 'manual') {
        $('#tab-manual-link').tab('show');
    } else if (targetTab === 'inquiry') {
        $('#tab-inquiry-link').tab('show');
    } else {
        $('#tab-overview-link').tab('show');
    }

    $('#productSpecsModal').modal('show');
}

function switchToInquiryTab() {
    $('#tab-inquiry-link').tab('show');
}

function openGeneralInquiry() {
    $('#specsModalTitle').text('General CCTV Inquiry / Consultation');
    $('#specsModalName').text('Vijay Electronics Unnao - Sales & Service Helpdesk');
    $('#specsModalCat').text('CUSTOMER SUPPORT HOTLINE');
    $('#specsModalCode').text('UNNAO-SUPPORT-8090090051');
    $('#specsModalImg').attr('src', 'assets/images/got-a-query.png').attr('alt', 'Vijay Electronics Unnao Inquiry');
    $('#modalFormProduct').val('General CCTV Inquiry & Site Survey Request');
    $('#tab-inquiry-link').tab('show');
    $('#productSpecsModal').modal('show');
}

function simulateDownload(docName) {
    var prodName = $('#specsModalName').text();
    alert('Preparing ' + docName.replace(/_/g, ' ') + ' for: ' + prodName + '\n\nFor printed manual copies, technical assistance, or installation in Unnao (9 Purani Bazar), call 8090090051.');
}

function handleModalInquirySubmit(e) {
    e.preventDefault();
    var product = $('#modalFormProduct').val();
    var name = $('#modalFormName').val().trim();
    var phone = $('#modalFormPhone').val().trim();
    var inqType = $('#modalFormType').val();
    var msg = $('#modalFormMsg').val().trim() || 'Please share pricing, manual and installation details.';

    $('#modalFormSuccess').fadeIn();

    var fullText = "Hello Vijay Electronics Unnao,\n" +
        "*Product Inquiry & Manual Request:*\n" +
        "• *Product:* " + product + "\n" +
        "• *Customer Name:* " + name + "\n" +
        "• *Phone:* " + phone + "\n" +
        "• *Inquiry Type:* " + inqType + "\n" +
        "• *Message:* " + msg;

    var waUrl = "https://wa.me/918090090051?text=" + encodeURIComponent(fullText);
    setTimeout(function () {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
    }, 800);
}

function handleInquirySubmit(e) {
    e.preventDefault();
    var name = $('#formName').val().trim();
    var phone = $('#formPhone').val().trim();
    var service = $('#formService').val();
    var location = $('#formLocation').val().trim() || 'Unnao';
    var message = $('#formMessage').val().trim() || 'Looking for installation or repair details';

    $('#formSuccessMessage').fadeIn();

    var fullMessage = "नमस्ते Vijay Electronics Unnao,\n" +
        "*New Service / CCTV Inquiry:*\n" +
        "• *नाम (Name):* " + name + "\n" +
        "• *मोबाइल (Phone):* " + phone + "\n" +
        "• *काम (Service Needed):* " + service + "\n" +
        "• *इलाका (Area):* " + location + "\n" +
        "• *विवरण (Cameras / DVR-NVR Model):* " + message + "\n" +
        "कृपया सामान और विजिट/फिटिंग का खर्च अलग बताएं।";

    var waLink = "https://wa.me/918090090051?text=" + encodeURIComponent(fullMessage);
    setTimeout(function () {
        window.open(waLink, '_blank', 'noopener,noreferrer');
    }, 800);
}

function triggerCategoryFilter(cat) {
    filterCategory(cat);
    var target = $('#products');
    if (target.length) {
        if ($(window).width() < 992) {
            $('.navWrapper').slideUp(200);
            $('.menuBtn').removeClass('menuOpen');
        }
        $('.subMenuContainer').slideUp(200);
        $('html, body').stop().animate({
            scrollTop: target.offset().top - 75
        }, 500);
    }
}

function filterCategory(cat) {
    $('.filter-btn').removeClass('active');
    $('.filter-btn').each(function () {
        var onclickAttr = $(this).attr('onclick');
        if (onclickAttr && onclickAttr.indexOf("'" + cat + "'") !== -1) {
            $(this).addClass('active');
        }
    });

    if (cat === 'all') {
        $('.product-item').fadeIn(300);
    } else {
        $('.product-item').each(function () {
            if ($(this).data('category') === cat) {
                $(this).fadeIn(300);
            } else {
                $(this).fadeOut(200);
            }
        });
    }
}

function loadYouTubeDemo(btn) {
    var container = btn.parentElement;
    if (!container) return;
    var iframe = document.createElement('iframe');
    iframe.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;border:0;';
    iframe.src = 'https://www.youtube-nocookie.com/embed/xxQnfQqMMRU?autoplay=1&rel=0';
    iframe.title = 'CCTV Camera Surveillance Demo - Vijay Electronics Unnao';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    container.innerHTML = '';
    container.appendChild(iframe);
}

$(document).ready(function () {
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 800, once: true });
    }

    if ($('.home-banner').length && !$('.home-banner').hasClass('slick-initialized')) {
        $('.home-banner').slick({
            dots: true,
            arrows: true,
            autoplay: true,
            autoplaySpeed: 9000,
            speed: 650,
            infinite: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            nextArrow: '<button type="button" class="slick-custom-arrow slick-custom-arrow-right" aria-label="Next slide"><i class="fas fa-chevron-right"></i></button>',
            prevArrow: '<button type="button" class="slick-custom-arrow slick-custom-arrow-left" aria-label="Previous slide"><i class="fas fa-chevron-left"></i></button>',
            pauseOnHover: false
        });
    }

    if ($('.work-together-slider').length && !$('.work-together-slider').hasClass('slick-initialized')) {
        $('.work-together-slider').slick({
            dots: true,
            arrows: true,
            autoplay: true,
            autoplaySpeed: 3000,
            speed: 800,
            infinite: true,
            slidesToShow: 3,
            slidesToScroll: 1,
            nextArrow: '<button type="button" class="slick-custom-arrow slick-custom-arrow-right" aria-label="Next photo"><i class="fas fa-chevron-right"></i></button>',
            prevArrow: '<button type="button" class="slick-custom-arrow slick-custom-arrow-left" aria-label="Previous photo"><i class="fas fa-chevron-left"></i></button>',
            responsive: [
                { breakpoint: 992, settings: { slidesToShow: 2 } },
                { breakpoint: 576, settings: { slidesToShow: 1 } }
            ]
        });
    }

    $('.menuBtn').on('click', function (e) {
        e.preventDefault();
        $('.navWrapper').slideToggle(300);
        $(this).toggleClass('menuOpen');
    });

    $('.withSubmenu').on('click', function (e) {
        e.preventDefault();
        var target = $(this).attr('data-target') || $(this).attr('href');
        $('.subMenuContainer').not(target).slideUp(200);
        $(target).slideToggle(200);
    });

    $(document).on('click', function (e) {
        if (!$(e.target).closest('.navigation, .pageHeader').length) {
            $('.subMenuContainer').slideUp(200);
        }
    });

    $('.searchTrigger').on('click', function (e) {
        e.preventDefault();
        $('.search-overlay').fadeIn(250);
        $('#siteSearchInput').focus();
    });

    $('.search-close-btn').on('click', function () {
        $('.search-overlay').fadeOut(250);
    });

    $('#siteSearchInput').on('keyup', function () {
        var query = $(this).val().toLowerCase().trim();
        if (query.length > 0) {
            $('.product-item').each(function () {
                var text = $(this).text().toLowerCase();
                if (text.indexOf(query) !== -1) {
                    $(this).show();
                } else {
                    $(this).hide();
                }
            });
        } else {
            $('.product-item').show();
        }
    });

    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('#back-to-top').addClass('show');
        } else {
            $('#back-to-top').removeClass('show');
        }
    });

    $('#back-to-top').on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, 500);
    });

    $('a[href^="#"]').on('click', function (e) {
        var href = this.getAttribute('href');
        if (!href || href === '#' || href === '#got-query-form' || this.id === 'back-to-top') return;
        if ($(this).attr('data-toggle') === 'tab' || $(this).attr('data-toggle') === 'collapse') return;
        var target = $(href);
        if (target.length) {
            e.preventDefault();
            $('.search-overlay').fadeOut(250);
            if ($(window).width() < 992) {
                $('.navWrapper').slideUp(200);
                $('.menuBtn').removeClass('menuOpen');
            }
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 75
            }, 500);
        }
    });

    // Keyboard support for interactive cards
    $(document).on('keydown', '[role="button"][tabindex="0"]', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });
});
