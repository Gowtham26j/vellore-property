document.addEventListener("DOMContentLoaded", function () {
  // 1. Initial State & Data Store
  const DEFAULT_PROPERTIES = [
    {
      id: 1,
      title: "Premium Residential Plot near VIT",
      type: "plot",
      status: "for-sale",
      locality: "vit-zone",
      localityName: "VIT Zone, Vellore",
      builder: "sri-sai",
      builderName: "Sri Sai Land Promoters",
      price: 4500000,
      area: 2400,
      roadWidth: "30ft Road",
      badge: "DTCP Approved",
      lat: 12.9785,
      lng: 79.1565,
      images: [
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1444333509402-33345d24d4b4?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Excellent residential plot situated within the rapid growth zone of VIT University. Has clear DTCP approvals, sweet drinking groundwater access at 40ft depth, immediate electricity hookup, and secure compound wall fencing. Promoted directly by Sri Sai Land Promoters.",
      agent: {
        name: "Meera Krishnan",
        company: "Sri Sai Land Promoters",
        role: "Managing Partner",
        rating: 4.9,
        phone: "+919876543211",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
      },
      date: 1781600000000
    },
    {
      id: 2,
      title: "Commercial Land on Highway",
      type: "commercial",
      status: "for-sale",
      locality: "sathuvachari",
      localityName: "Sathuvachari, Vellore",
      builder: "sri-sai",
      builderName: "Sri Sai Land Promoters",
      price: 35000000,
      area: 12000,
      roadWidth: "80ft Road",
      badge: "Highway Facing",
      lat: 12.9515,
      lng: 79.1580,
      images: [
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1444333509402-33345d24d4b4?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Prime commercial land facing Chennai-Bangalore National Highway (NH-48) in Sathuvachari. Highly visible front facing space with 80ft road width. Ideal for retail complexes, commercial auto hubs, corporate office blocks, or multi-level showrooms.",
      agent: {
        name: "Meera Krishnan",
        company: "Sri Sai Land Promoters",
        role: "Managing Partner",
        rating: 4.9,
        phone: "+919876543211",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
      },
      date: 1781610000000
    },
    {
      id: 3,
      title: "Gated Layout Plots at Gandhi Nagar",
      type: "plot",
      status: "for-sale",
      locality: "gandhi-nagar",
      localityName: "Gandhi Nagar, Vellore",
      builder: "fort-city",
      builderName: "Fort City Housing",
      price: 3800000,
      area: 1800,
      roadWidth: "30ft Road",
      badge: "Gated Layout",
      lat: 12.9700,
      lng: 79.1410,
      images: [
        "https://images.unsplash.com/photo-1444333509402-33345d24d4b4?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Gated layout residential plots with full layout security, street lights, blacktop roads, overhead water tank connection, and dedicated children park amenities. Ready for construction in premium Gandhi Nagar extension area.",
      agent: {
        name: "Rajesh Sekhar",
        company: "Fort City Housing",
        role: "Director of Sales",
        rating: 4.6,
        phone: "+919876543212",
        avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80"
      },
      date: 1781620000000
    },
    {
      id: 4,
      title: "Luxury 4BHK Villa near Katpadi Junction",
      type: "villa",
      status: "for-sale",
      locality: "katpadi",
      localityName: "Katpadi, Vellore",
      builder: "vellore-prime",
      builderName: "Vellore Prime Realtors",
      price: 18500000,
      area: 3200,
      roadWidth: "40ft Road",
      badge: "New Layout",
      lat: 12.9845,
      lng: 79.1340,
      images: [
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Magnificent luxury villa featuring 4 spacious bedrooms, modular kitchen, home theater room, and marble floorings throughout. Strategically located within 2km of Katpadi Railway Junction with easy highway accessibility.",
      agent: {
        name: "Anand Kumar",
        company: "Vellore Prime Realtors",
        role: "Senior Layout Consultant",
        rating: 4.8,
        phone: "+919876543210",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80"
      },
      date: 1781630000000
    },
    {
      id: 5,
      title: "Modern 2BHK Apartment in Sathuvachari",
      type: "apartment",
      status: "for-rent",
      locality: "sathuvachari",
      localityName: "Sathuvachari, Vellore",
      builder: "sri-sai",
      builderName: "Sri Sai Land Promoters",
      price: 18000,
      area: 1150,
      roadWidth: "25ft Road",
      badge: "Gated Layout",
      lat: 12.9460,
      lng: 79.1500,
      images: [
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Spacious semi-furnished apartment for rent in a gated security society. Features elevator, reserved car parking, solar water, 24/7 security guard, and power backup generator. Ready to occupy.",
      agent: {
        name: "Meera Krishnan",
        company: "Sri Sai Land Promoters",
        role: "Managing Partner",
        rating: 4.9,
        phone: "+919876543211",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
      },
      date: 1781640000000
    },
    {
      id: 6,
      title: "DTCP Residential Plots near Ranipet",
      type: "plot",
      status: "for-sale",
      locality: "ranipet",
      localityName: "Ranipet Extension, Vellore",
      builder: "fort-city",
      builderName: "Fort City Housing",
      price: 2400000,
      area: 1500,
      roadWidth: "30ft Road",
      badge: "Panchayat Approved",
      lat: 12.9280,
      lng: 79.3300,
      images: [
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Affordable residential layout plots in clean Ranipet layout extension. 1500 Sq.Ft clear titles with panchayat approval stamps. Excellent choice for investment or budget home construction.",
      agent: {
        name: "Rajesh Sekhar",
        company: "Fort City Housing",
        role: "Director of Sales",
        rating: 4.6,
        phone: "+919876543212",
        avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80"
      },
      date: 1781650000000
    }
  ];

  let properties = [];
  let map;
  let markersGroup;
  let activeMarkersMap = {}; // mapping propertyId to Leaflet marker
  let cardSlideIndexes = {}; // mapping propertyId to active image slide index
  let detailModalActiveSlide = 0;

  // Active filters tracker
  let activeFilters = {
    keyword: '',
    location: '',
    status: '',
    type: '',
    priceMin: 500000,
    priceMax: 50000000,
    areaMin: '',
    roadMin: '',
    approval: '',
    builder: ''
  };

  // 2. Initialize App
  function init() {
    loadPropertiesData();
    initMap();
    initPriceSliders();
    renderRatingStars();
    applyFiltersAndRender();
    renderBuildersSection();
    setupScrollReveal();
    setupMobileMenu();
  }

  // Load properties from LocalStorage + Default
  function loadPropertiesData() {
    const saved = localStorage.getItem("vellore_properties");
    if (saved) {
      try {
        properties = JSON.parse(saved);
      } catch (e) {
        properties = [...DEFAULT_PROPERTIES];
      }
    } else {
      properties = [...DEFAULT_PROPERTIES];
      localStorage.setItem("vellore_properties", JSON.stringify(properties));
    }
  }

  // 3. Leaflet Map Engine
  function initMap() {
    const mapEl = document.getElementById("map");
    if (!mapEl) return;

    // Center of Vellore region
    map = L.map("map", {
      scrollWheelZoom: false
    }).setView([12.95, 79.15], 11);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    markersGroup = L.layerGroup().addTo(map);

    // Invalidate size on transition end or window resize to prevent grey sections
    window.addEventListener("resize", () => {
      if (map) map.invalidateSize();
    });
  }

  // 4. Custom Double Range Price Sliders
  const priceMinSlider = document.getElementById("price-min");
  const priceMaxSlider = document.getElementById("price-max");
  const priceMinLbl = document.getElementById("price-min-lbl");
  const priceMaxLbl = document.getElementById("price-max-lbl");
  const sliderTrack = document.getElementById("slider-track");

  function initPriceSliders() {
    if (!priceMinSlider || !priceMaxSlider) return;
    
    // Set initial track color
    updateSliderTrack();
    
    // Sync slider changes
    priceMinSlider.addEventListener("input", slideMin);
    priceMaxSlider.addEventListener("input", slideMax);
  }

  window.slideMin = function() {
    let gap = 1000000; // 10 Lakhs gap
    let minVal = parseInt(priceMinSlider.value);
    let maxVal = parseInt(priceMaxSlider.value);

    if (maxVal - minVal < gap) {
      priceMinSlider.value = maxVal - gap;
    }
    priceMinLbl.textContent = formatIndianCurrency(priceMinSlider.value);
    activeFilters.priceMin = parseInt(priceMinSlider.value);
    updateSliderTrack();
  };

  window.slideMax = function() {
    let gap = 1000000;
    let minVal = parseInt(priceMinSlider.value);
    let maxVal = parseInt(priceMaxSlider.value);

    if (maxVal - minVal < gap) {
      priceMaxSlider.value = minVal + gap;
    }
    priceMaxLbl.textContent = formatIndianCurrency(priceMaxSlider.value);
    activeFilters.priceMax = parseInt(priceMaxSlider.value);
    updateSliderTrack();
  };

  function updateSliderTrack() {
    if (!sliderTrack || !priceMinSlider || !priceMaxSlider) return;
    const minVal = parseInt(priceMinSlider.value);
    const maxVal = parseInt(priceMaxSlider.value);
    const minPercent = ((minVal - priceMinSlider.min) / (priceMinSlider.max - priceMinSlider.min)) * 100;
    const maxPercent = ((maxVal - priceMaxSlider.min) / (priceMaxSlider.max - priceMaxSlider.min)) * 100;
    
    sliderTrack.style.left = minPercent + "%";
    sliderTrack.style.right = (100 - maxPercent) + "%";
  }

  // 5. Dynamic Filtering & Sorting
  window.triggerSearch = function() {
    // Collect values from row controls
    activeFilters.keyword = document.getElementById("keyword-search").value.toLowerCase().trim();
    activeFilters.location = document.getElementById("location-select").value;
    activeFilters.builder = document.getElementById("builder-select").value;
    activeFilters.type = document.getElementById("type-select").value;

    // Collect advanced values
    activeFilters.status = document.getElementById("status-select").value;
    activeFilters.areaMin = document.getElementById("area-min").value;
    activeFilters.roadMin = document.getElementById("road-min").value;
    activeFilters.approval = document.getElementById("approval-select").value;

    applyFiltersAndRender();
  };

  window.handleKeyPress = function(event) {
    if (event.key === "Enter") {
      triggerSearch();
    }
  };

  window.filterByTypeMenu = function(typeString) {
    document.getElementById("type-select").value = typeString;
    activeFilters.type = typeString;
    
    // Scroll smoothly to properties listings
    const targetSection = document.getElementById("properties");
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    applyFiltersAndRender();
  };

  window.toggleAdvancedFilters = function() {
    const advPanel = document.getElementById("advanced-panel");
    if (advPanel) {
      advPanel.classList.toggle("show");
    }
  };

  window.resetAllFilters = function() {
    // Reset controls
    document.getElementById("keyword-search").value = "";
    document.getElementById("location-select").value = "";
    document.getElementById("builder-select").value = "";
    document.getElementById("type-select").value = "";
    document.getElementById("status-select").value = "";
    document.getElementById("area-min").value = "";
    document.getElementById("road-min").value = "";
    document.getElementById("approval-select").value = "";
    
    priceMinSlider.value = priceMinSlider.min;
    priceMaxSlider.value = priceMaxSlider.max;
    
    priceMinLbl.textContent = formatIndianCurrency(priceMinSlider.min);
    priceMaxLbl.textContent = formatIndianCurrency(priceMaxSlider.max);
    updateSliderTrack();

    // Reset filters object
    activeFilters = {
      keyword: '',
      location: '',
      status: '',
      type: '',
      priceMin: parseInt(priceMinSlider.min),
      priceMax: parseInt(priceMaxSlider.max),
      areaMin: '',
      roadMin: '',
      approval: '',
      builder: ''
    };

    applyFiltersAndRender();
  };

  window.triggerSorting = function() {
    applyFiltersAndRender();
  };

  function applyFiltersAndRender() {
    let filtered = properties.filter(p => {
      // 1. Text Search matching title, locality name, builder name, or description
      if (activeFilters.keyword) {
        const titleMatch = p.title.toLowerCase().includes(activeFilters.keyword);
        const locMatch = p.localityName.toLowerCase().includes(activeFilters.keyword);
        const descMatch = p.description.toLowerCase().includes(activeFilters.keyword);
        const builderMatch = (p.builderName || '').toLowerCase().includes(activeFilters.keyword);
        if (!titleMatch && !locMatch && !descMatch && !builderMatch) return false;
      }

      // 2. Locality Dropdown matching
      if (activeFilters.location && p.locality !== activeFilters.location) {
        return false;
      }

      // 3. Builder Dropdown matching
      if (activeFilters.builder && p.builder !== activeFilters.builder) {
        return false;
      }

      // 4. Type matching
      if (activeFilters.type && p.type !== activeFilters.type) {
        return false;
      }

      // 5. Price Min/Max bounds
      if (p.price < activeFilters.priceMin || p.price > activeFilters.priceMax) {
        return false;
      }

      // 6. Status matching (Advanced)
      if (activeFilters.status && p.status !== activeFilters.status) {
        return false;
      }

      // 7. Area Min
      if (activeFilters.areaMin && p.area < parseInt(activeFilters.areaMin)) {
        return false;
      }

      // 8. Road Min
      if (activeFilters.roadMin) {
        const matched = p.roadWidth.match(/\d+/);
        if (matched) {
          const w = parseInt(matched[0]);
          if (w < parseInt(activeFilters.roadMin)) return false;
        } else {
          return false;
        }
      }

      // 9. Approval status (badges check)
      if (activeFilters.approval) {
        const appKeyword = activeFilters.approval.toLowerCase();
        if (!p.badge.toLowerCase().includes(appKeyword)) {
          return false;
        }
      }

      return true;
    });

    // Handle Sorting
    const sortVal = document.getElementById("sort-select") ? document.getElementById("sort-select").value : 'latest';
    if (sortVal === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortVal === 'area-desc') {
      filtered.sort((a, b) => b.area - a.area);
    } else {
      filtered.sort((a, b) => b.date - a.date);
    }

    // Update results badge counter
    const countNum = document.getElementById("listings-count-num");
    if (countNum) countNum.textContent = filtered.length;

    renderPropertiesGrid(filtered);
    updateMapMarkers(filtered);
  }

  // 6. Card Grid Rendering & Carousel Logic
  function renderPropertiesGrid(list) {
    const grid = document.getElementById("properties-grid");
    if (!grid) return;

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 50px 20px;">
          <i class="fas fa-search-minus" style="font-size: 48px; color: var(--text-light); margin-bottom: 15px;"></i>
          <h4 style="color: var(--primary); font-size: 18px; margin-bottom: 8px;">No Properties Found</h4>
          <p style="color: var(--text-body); font-size: 14px;">Try loosening your filters or resetting the price sliders.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = list.map(p => {
      if (cardSlideIndexes[p.id] === undefined) {
        cardSlideIndexes[p.id] = 0;
      }
      
      const activeIdx = cardSlideIndexes[p.id];
      const imagesHtml = p.images.map((img, i) => `
        <img src="${img}" alt="${p.title}" class="property-slide-img ${i === activeIdx ? 'active' : ''}" data-index="${i}">
      `).join('');

      return `
        <div class="property-card" id="card-${p.id}" onmouseenter="highlightMapMarker(${p.id}, true)" onmouseleave="highlightMapMarker(${p.id}, false)">
          <div class="property-gallery">
            <div class="photo-count-badge"><i class="fas fa-camera"></i> <span>${activeIdx + 1}/${p.images.length}</span></div>
            <div class="card-badge-container">
              <span class="card-badge status-badge">${p.status === 'for-sale' ? 'For Sale' : 'For Rent'}</span>
              ${p.badge ? `<span class="card-badge approval-badge">${p.badge}</span>` : ''}
            </div>
            
            <div class="property-gallery-slides" id="slides-${p.id}">
              ${imagesHtml}
            </div>

            <button class="gallery-arrow prev" onclick="handleSlideArrow(event, ${p.id}, -1)"><i class="fas fa-chevron-left"></i></button>
            <button class="gallery-arrow next" onclick="handleSlideArrow(event, ${p.id}, 1)"><i class="fas fa-chevron-right"></i></button>
          </div>

          <div class="property-info">
            <h3 onclick="showPropertyDetails(${p.id})">${p.title}</h3>
            <p class="loc"><i class="fas fa-map-marker-alt"></i> ${p.localityName}</p>
            <div class="meta">
              <span><i class="fas fa-ruler-combined"></i> ${p.area.toLocaleString('en-IN')} Sq.Ft</span>
              <span><i class="fas fa-road"></i> ${p.roadWidth || 'Layout road'}</span>
            </div>
            <div class="builder-tag" style="font-size:12.5px; color:var(--text-body); margin-top:-8px; margin-bottom:12px; font-weight:600; display:flex; align-items:center; gap:6px;">
              <i class="fas fa-building" style="color:var(--accent);"></i> Builder: <strong style="color:var(--text-dark);">${p.builderName || 'Independent Builder'}</strong>
            </div>
            <div class="card-footer-price">
              <div class="price">${formatPriceLabel(p.price, p.status)}</div>
              <button class="btn-card-detail" onclick="showPropertyDetails(${p.id})">Details</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Handle Card Gallery arrows click
  window.handleSlideArrow = function(event, id, direction) {
    event.stopPropagation();
    const imgCount = properties.find(p => p.id === id).images.length;
    let currIdx = cardSlideIndexes[id];

    currIdx += direction;
    if (currIdx < 0) {
      currIdx = imgCount - 1;
    } else if (currIdx >= imgCount) {
      currIdx = 0;
    }

    cardSlideIndexes[id] = currIdx;

    const cardEl = document.getElementById(`card-${id}`);
    if (cardEl) {
      const badgeSpan = cardEl.querySelector(".photo-count-badge span");
      if (badgeSpan) badgeSpan.textContent = `${currIdx + 1}/${imgCount}`;

      const images = cardEl.querySelectorAll(".property-slide-img");
      images.forEach((img, i) => {
        if (i === currIdx) {
          img.classList.add("active");
        } else {
          img.classList.remove("active");
        }
      });
    }
  };

  // Render map markers based on filtered items list
  function updateMapMarkers(list) {
    if (!map || !markersGroup) return;

    markersGroup.clearLayers();
    activeMarkersMap = {};

    if (list.length === 0) return;

    const bounds = L.latLngBounds();

    list.forEach(p => {
      const customPin = L.divIcon({
        className: 'custom-leaflet-marker',
        html: `<div style="
          width: 38px; 
          height: 38px; 
          background: var(--accent); 
          color: white; 
          border: 3px solid #ffffff; 
          border-radius: 50%; 
          display: flex; 
          align-items: center; 
          justify-content: center;
          box-shadow: 0 4px 10px rgba(0,0,0,0.3);
          transition: var(--transition);
        "><i class="fas ${p.type === 'plot' ? 'fa-tree' : 'fa-house'}"></i></div>`,
        iconSize: [38, 38],
        iconAnchor: [19, 19]
      });

      const marker = L.marker([p.lat, p.lng], { icon: customPin }).addTo(markersGroup);

      const popupHtml = `
        <div style="font-family: 'Plus Jakarta Sans', sans-serif; min-width: 180px;">
          <h4 style="font-weight: 700; color: #0f172a; margin: 0 0 4px 0; font-size: 13.5px; line-height: 1.3;">${p.title}</h4>
          <p style="color: #64748b; font-size: 11px; margin: 0 0 8px 0; font-weight: 500;"><i class="fas fa-map-marker-alt"></i> ${p.localityName}</p>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-weight:800; font-size:14px; color:#c00000;">${formatPriceLabel(p.price, p.status)}</span>
            <button onclick="showPropertyDetails(${p.id})" style="
              background: #c00000; 
              color: white; 
              border: none; 
              padding: 5px 10px; 
              border-radius: 4px; 
              font-size: 10px; 
              font-weight: 700; 
              cursor: pointer;
            ">View Info</button>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml, { closeButton: false });
      activeMarkersMap[p.id] = marker;
      bounds.extend([p.lat, p.lng]);
    });

    if (list.length > 0) {
      map.fitBounds(bounds, { padding: [40, 40] });
    }
  }

  // Highlight card boundary when marker hovered
  window.highlightMapMarker = function(id, isHighlight) {
    const marker = activeMarkersMap[id];
    const card = document.getElementById(`card-${id}`);
    
    if (marker) {
      const iconDiv = marker.getElement();
      if (iconDiv) {
        const pin = iconDiv.querySelector("div");
        if (pin) {
          if (isHighlight) {
            pin.style.background = "#ff4d4d"; // lighter red highlight
            pin.style.transform = "scale(1.15)";
            pin.style.zIndex = "999";
          } else {
            pin.style.background = "var(--accent)"; // fallback to brand red
            pin.style.transform = "scale(1)";
            pin.style.zIndex = "auto";
          }
        }
      }
    }

    if (card) {
      if (isHighlight) {
        card.classList.add("highlighted-card");
      } else {
        card.classList.remove("highlighted-card");
      }
    }
  };

  // 7. Rich Property Detail Modal
  window.showPropertyDetails = function(id) {
    const p = properties.find(item => item.id === id);
    if (!p) return;

    detailModalActiveSlide = 0;
    const body = document.getElementById("modal-detail-body");
    const modal = document.getElementById("property-detail-modal");

    if (!body || !modal) return;

    const carouselSlides = p.images.map((img, i) => `
      <img src="${img}" alt="${p.title}" class="detail-carousel-img ${i === 0 ? 'active' : ''}" data-idx="${i}">
    `).join('');

    const carouselIndicators = p.images.map((_, i) => `
      <span class="indicator-dot ${i === 0 ? 'active' : ''}" onclick="setDetailCarouselSlide(${i})" data-idx="${i}"></span>
    `).join('');

    const textMsg = encodeURIComponent(`Hello Vellore.jbss.in! I am interested in property promoted by ${p.builderName}: "${p.title}" (${formatPriceLabel(p.price, p.status)}) located in ${p.localityName}. Please share documentation and titles.`);
    const waLink = `https://wa.me/914162224100?text=${textMsg}`;

    body.innerHTML = `
      <div class="detail-carousel-wrapper">
        <div class="detail-carousel-slides" id="modal-slides">
          ${carouselSlides}
        </div>
        <div class="detail-carousel-indicators">
          ${carouselIndicators}
        </div>
        
        <button class="gallery-arrow prev" onclick="changeDetailSlide(-1)"><i class="fas fa-chevron-left"></i></button>
        <button class="gallery-arrow next" onclick="changeDetailSlide(1)"><i class="fas fa-chevron-right"></i></button>
      </div>

      <div class="detail-main-header">
        <div class="detail-header-left">
          <h3>${p.title}</h3>
          <p class="detail-location"><i class="fas fa-map-marker-alt"></i> ${p.localityName} (Coords: ${p.lat.toFixed(4)}, ${p.lng.toFixed(4)})</p>
        </div>
        <div class="detail-header-right">
          <div class="detail-price">${formatPriceLabel(p.price, p.status)}</div>
          <div class="detail-badges">
            <span class="card-badge status-badge">${p.status === 'for-sale' ? 'For Sale' : 'For Rent'}</span>
            ${p.badge ? `<span class="card-badge approval-badge">${p.badge}</span>` : ''}
            <span class="card-badge type-badge">${p.type}</span>
          </div>
        </div>
      </div>

      <div class="detail-spec-grid">
        <div class="spec-item">
          <span class="spec-label">Area Size</span>
          <span class="spec-value"><i class="fas fa-ruler-combined"></i> ${p.area.toLocaleString('en-IN')} Sq.Ft</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Road Width</span>
          <span class="spec-value"><i class="fas fa-road"></i> ${p.roadWidth || 'Layout Road'}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Builder Name</span>
          <span class="spec-value"><i class="fas fa-building"></i> ${p.builderName || 'Independent'}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Title Status</span>
          <span class="spec-value"><i class="fas fa-shield-halved"></i> Clear Title</span>
        </div>
      </div>

      <div class="detail-split-body">
        <div class="detail-description">
          <h4>Property Description</h4>
          <p>${p.description}</p>
        </div>
        <div class="detail-contact-pane">
          <h4>Assigned Promoter</h4>
          <div class="agent-contact-box">
            <div class="agent-small-profile">
              <img src="${p.agent.avatar}" alt="${p.agent.name}" class="agent-small-avatar">
              <div class="agent-small-name">
                <h5>${p.agent.name}</h5>
                <p>${p.agent.company}</p>
              </div>
            </div>
            <div class="agent-contact-btns">
              <a href="tel:${p.agent.phone}" class="btn-agent-call"><i class="fas fa-phone"></i> Call Builder Office</a>
              <a href="${waLink}" target="_blank" class="btn-agent-wa"><i class="fab fa-whatsapp"></i> WhatsApp Inquiry</a>
            </div>
          </div>
        </div>
      </div>
    `;

    modal.addToMap = true; // flag to trigger open
    modal.classList.add("show");
  };

  window.closeDetailModal = function() {
    const modal = document.getElementById("property-detail-modal");
    if (modal) modal.classList.remove("show");
  };

  window.changeDetailSlide = function(direction) {
    const slides = document.querySelectorAll("#modal-slides .detail-carousel-img");
    const dots = document.querySelectorAll(".detail-carousel-indicators .indicator-dot");
    if (slides.length === 0) return;

    detailModalActiveSlide += direction;
    if (detailModalActiveSlide < 0) {
      detailModalActiveSlide = slides.length - 1;
    } else if (detailModalActiveSlide >= slides.length) {
      detailModalActiveSlide = 0;
    }

    slides.forEach((slide, idx) => {
      if (idx === detailModalActiveSlide) {
        slide.classList.add("active");
        dots[idx].classList.add("active");
      } else {
        slide.classList.remove("active");
        dots[idx].classList.remove("active");
      }
    });
  };

  window.setDetailCarouselSlide = function(slideIdx) {
    detailModalActiveSlide = slideIdx;
    const slides = document.querySelectorAll("#modal-slides .detail-carousel-img");
    const dots = document.querySelectorAll(".detail-carousel-indicators .indicator-dot");

    slides.forEach((slide, idx) => {
      if (idx === detailModalActiveSlide) {
        slide.classList.add("active");
        dots[idx].classList.add("active");
      } else {
        slide.classList.remove("active");
        dots[idx].classList.remove("active");
      }
    });
  };

  // Close modals on clicking background backdrop blur
  window.onclick = function(event) {
    const detailModal = document.getElementById("property-detail-modal");
    const submitModal = document.getElementById("submit-property-modal");
    
    if (event.target === detailModal) {
      closeDetailModal();
    }
    if (event.target === submitModal) {
      closeSubmitModal();
    }
  };

  // 8. Submit Property Simulator
  window.openSubmitModal = function() {
    const modal = document.getElementById("submit-property-modal");
    if (modal) modal.classList.add("show");
  };

  window.closeSubmitModal = function() {
    const modal = document.getElementById("submit-property-modal");
    if (modal) modal.classList.remove("show");
  };

  window.handleNewProperty = function(event) {
    event.preventDefault();

    const title = document.getElementById("prop-title").value;
    const price = parseInt(document.getElementById("prop-price").value);
    const area = parseInt(document.getElementById("prop-area").value);
    const type = document.getElementById("prop-type").value;
    const status = document.getElementById("prop-status").value;
    const locality = document.getElementById("prop-locality").value;
    const roadWidth = document.getElementById("prop-road").value || "30ft Road";
    const builder = document.getElementById("prop-builder").value;
    const badge = document.getElementById("prop-badge").value;
    const lat = parseFloat(document.getElementById("prop-lat").value);
    const lng = parseFloat(document.getElementById("prop-lng").value);
    const rawImages = document.getElementById("prop-images").value.trim();
    const description = document.getElementById("prop-desc").value;

    let images = [];
    if (rawImages) {
      images = rawImages.split(",").map(url => url.trim()).filter(url => url !== "");
    }

    if (images.length === 0) {
      if (type === 'plot' || type === 'commercial') {
        images = [
          "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
        ];
      } else if (type === 'villa') {
        images = [
          "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80"
        ];
      } else {
        images = [
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80"
        ];
      }
    }

    // Builder mappings lookup
    const builderMapping = {
      'sri-sai': 'Sri Sai Land Promoters',
      'vellore-prime': 'Vellore Prime Realtors',
      'fort-city': 'Fort City Housing',
      'independent': 'Independent Builder'
    };
    const builderName = builderMapping[builder] || "Independent Builder";

    // Mappings lookup for agents
    const AGENTS_LIST = [
      {
        name: "Anand Kumar",
        company: "Vellore Prime Realtors",
        role: "Senior Layout Consultant",
        rating: 4.8,
        phone: "+919876543210",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80"
      },
      {
        name: "Meera Krishnan",
        company: "Sri Sai Land Promoters",
        role: "Managing Partner",
        rating: 4.9,
        phone: "+919876543211",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
      },
      {
        name: "Rajesh Sekhar",
        company: "Fort City Housing",
        role: "Director of Sales",
        rating: 4.6,
        phone: "+919876543212",
        avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80"
      }
    ];

    // Assign appropriate agent matching builder if possible, otherwise randomize
    let agent = AGENTS_LIST.find(a => a.company.toLowerCase().includes(builder.split('-')[0])) || AGENTS_LIST[Math.floor(Math.random() * AGENTS_LIST.length)];
    
    const localityMapping = {
      'katpadi': 'Katpadi, Vellore',
      'sathuvachari': 'Sathuvachari, Vellore',
      'gandhi-nagar': 'Gandhi Nagar, Vellore',
      'ranipet': 'Ranipet, Vellore',
      'vit-zone': 'VIT Zone, Vellore'
    };
    
    const localityName = localityMapping[locality] || (locality.charAt(0).toUpperCase() + locality.slice(1) + ", Vellore");

    const newProp = {
      id: Date.now(),
      title,
      price,
      area,
      type,
      status,
      locality,
      localityName,
      builder,
      builderName,
      roadWidth,
      badge,
      lat,
      lng,
      images,
      description,
      agent,
      date: Date.now()
    };

    properties.unshift(newProp);
    localStorage.setItem("vellore_properties", JSON.stringify(properties));

    document.getElementById("submitPropertyForm").reset();
    closeSubmitModal();
    
    showCustomNotification("Success! Your property has been pinned to the interactive map and grid listings.");
    
    applyFiltersAndRender();
    renderBuildersSection();
  };

  // Quick inquire from Agent cards directly
  window.inquireAgent = function(agentName, agencyName) {
    const contactForm = document.getElementById("propertyContactForm");
    const contactSection = document.getElementById("contact-section");
    
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }

    const subjectInput = document.getElementById("contact-subject");
    const msgInput = document.getElementById("contact-msg");

    if (subjectInput && msgInput) {
      subjectInput.value = `Consultation with ${agentName} (${agencyName})`;
      msgInput.value = `Hello, I would like to set up an inquiry consult with agent ${agentName} regarding layouts listed in Vellore. Please call me back.`;
      msgInput.focus();
    }
  };

  window.submitForm = function(event) {
    event.preventDefault();
    document.getElementById("propertyContactForm").reset();
    showCustomNotification("Success! Your message has been sent to our administrative portal.");
  };

  // 9. Utilities & Micro UI Elements
  function formatPriceLabel(priceNum, status) {
    const formatted = formatIndianCurrency(priceNum);
    if (status === 'for-rent') {
      return `${formatted}/month`;
    }
    return formatted;
  }

  function formatIndianCurrency(num) {
    if (num >= 10000000) {
      return '₹' + (num / 10000000).toFixed(2).replace(/\.00$/, '') + ' Cr';
    } else if (num >= 100000) {
      return '₹' + (num / 100000).toFixed(2).replace(/\.00$/, '') + ' Lakh';
    } else {
      return '₹' + num.toLocaleString('en-IN');
    }
  }

  function renderRatingStars() {
    const ratingBlocks = document.querySelectorAll('.agent-rating');
    ratingBlocks.forEach(block => {
      const structuralScore = parseFloat(block.getAttribute('data-rating'));
      const starsPlaceholder = block.querySelector('.stars');
      if (!starsPlaceholder) return;
      starsPlaceholder.innerHTML = ''; 

      for (let idx = 1; idx <= 5; idx++) {
        if (idx <= Math.floor(structuralScore)) {
          starsPlaceholder.innerHTML += '<i class="fas fa-star"></i>';
        } else if (idx - 0.5 <= structuralScore) {
          starsPlaceholder.innerHTML += '<i class="fas fa-star-half-alt"></i>';
        } else {
          starsPlaceholder.innerHTML += '<i class="far fa-star"></i>';
        }
      }
    });
  }

  // Floating notification toast
  function showCustomNotification(message) {
    const toast = document.createElement("div");
    toast.className = "toast-message";
    toast.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      background: #c00000;
      color: #ffffff;
      padding: 16px 28px;
      border-radius: var(--border-radius-md);
      box-shadow: 0 10px 30px rgba(0,0,0,0.25);
      border-left: 5px solid #ffffff;
      z-index: 11111;
      font-size: 14.5px;
      font-weight: 600;
      opacity: 0;
      transform: translateY(20px);
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    `;
    toast.innerHTML = `<i class="fas fa-circle-check" style="color:#ffffff; margin-right:10px; font-size:16px;"></i> ${message}`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = "1";
      toast.style.transform = "translateY(0)";
    }, 100);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(20px)";
      setTimeout(() => {
        toast.remove();
      }, 400);
    }, 4500);
  }

  // Scroll reveal setup
  function setupScrollReveal() {
    const scrollRevealElements = document.querySelectorAll('.reveal');
    function checkScrollReveal() {
      const triggerBottomEdge = window.innerHeight * 0.88;

      scrollRevealElements.forEach(element => {
        const elementTopPosition = element.getBoundingClientRect().top;
        if (elementTopPosition < triggerBottomEdge) {
          element.classList.add('active');
        }
      });
    }
    window.addEventListener('scroll', checkScrollReveal);
    checkScrollReveal();
  }

  // Mobile navigation drawer toggle
  function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById("mobile-menu");
    const navLinks = document.querySelector(".nav-links");

    if (mobileMenuBtn && navLinks) {
      mobileMenuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("mobile-active");
        const icon = mobileMenuBtn.querySelector("i");
        if (icon) {
          icon.classList.toggle("fa-bars");
          icon.classList.toggle("fa-xmark");
        }
      });
    }
  }

  // 10. Dynamic Builder Section Renderer
  function renderBuildersSection() {
    const grid = document.getElementById("builders-grid");
    if (!grid) return;

    const BUILDER_PROFILES = {
      'sri-sai': {
        name: "Sri Sai Land Promoters",
        tagline: "12+ Years Trust in Layout Promoters",
        icon: "fa-trowel-bricks",
        desc: "Well-known in Sathuvachari for premium DTCP residential layouts, gated farm layouts, and clear-title plotting developments."
      },
      'vellore-prime': {
        name: "Vellore Prime Realtors",
        tagline: "Commercial & Premium Residential Experts",
        icon: "fa-helmet-safety",
        desc: "Specializing in commercial zone plotting, high-end independent luxury villas, and prime VIT campus residential listings."
      },
      'fort-city': {
        name: "Fort City Housing",
        tagline: "Quality Construction & Gated Layouts",
        icon: "fa-building",
        desc: "Pioneering layout designers for budget-friendly plotting setups and high-security gated community layouts in Gandhi Nagar."
      },
      'independent': {
        name: "Independent Builders & Owners",
        tagline: "Local Land Promoters",
        icon: "fa-house",
        desc: "Individual residential land owners and local builders showcasing standalone residential properties across Vellore district."
      }
    };

    // Group properties by builder
    const builderGroups = {};
    properties.forEach(p => {
      const bSlug = p.builder || 'independent';
      if (!builderGroups[bSlug]) {
        builderGroups[bSlug] = [];
      }
      builderGroups[bSlug].push(p);
    });

    // Generate HTML for each builder group that has properties
    let html = "";
    Object.keys(BUILDER_PROFILES).forEach(slug => {
      const profile = BUILDER_PROFILES[slug];
      const projects = builderGroups[slug] || [];
      
      if (projects.length === 0) return;

      const totalValue = projects.reduce((sum, p) => p.status === 'for-sale' ? sum + Number(p.price || 0) : sum, 0);
      const locations = [...new Set(projects.map(p => p.localityName).filter(Boolean))].slice(0, 3).join(", ");
      const projectItemsHtml = projects.map(p => `
        <li class="builder-project-item" onclick="showPropertyDetails(${p.id})">
          <div class="builder-project-main">
            <span class="builder-property-name">${p.title}</span>
            <span class="builder-property-meta"><i class="fas fa-location-dot"></i> ${p.localityName} | ${p.area.toLocaleString("en-IN")} Sq.Ft</span>
          </div>
          <span class="project-price">${formatPriceLabel(p.price, p.status)}</span>
        </li>
      `).join('');

      html += `
        <div class="builder-card">
          <div class="builder-header">
            <div class="builder-logo-circle">
              <i class="fas ${profile.icon}"></i>
            </div>
            <div class="builder-title">
              <h3>${profile.name}</h3>
              <span>${profile.tagline}</span>
            </div>
          </div>
          <div class="builder-stats">
            <div>
              <strong>${projects.length}</strong>
              <span>Properties</span>
            </div>
            <div>
              <strong>${formatIndianCurrency(totalValue || projects[0].price)}</strong>
              <span>${totalValue ? 'Sale Value' : 'Starting Rent'}</span>
            </div>
          </div>
          <div class="builder-body">
            <p class="builder-desc">${profile.desc}</p>
            <p class="builder-locations"><i class="fas fa-map-location-dot"></i> ${locations}</p>
            <h4><i class="fas fa-list-check"></i> Builder Properties</h4>
            <ul class="builder-project-list">
              ${projectItemsHtml}
            </ul>
          </div>
          <div class="builder-footer">
            <button class="btn-builder-view" onclick="filterByBuilder('${slug}')"><i class="fas fa-filter"></i> Filter Builder Listings</button>
          </div>
        </div>
      `;
    });

    grid.innerHTML = html;
  }

  // Quick filter by builder
  window.filterByBuilder = function(builderSlug) {
    const builderSelect = document.getElementById("builder-select");
    if (builderSelect) {
      builderSelect.value = builderSlug;
      activeFilters.builder = builderSlug;
      
      const targetSection = document.getElementById("properties");
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
      
      applyFiltersAndRender();
    }
  };

  // Launch initialization
  init();
});
