import React, { useState, useRef, useEffect } from 'react';
import { Send, Home, Building, MapPin, DollarSign, Bed, Bath, Square, Bot, User } from 'lucide-react';

const ChatBot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: '¡Hola! 👋 Soy Ana, tu asistente virtual de Top Mexico Real Estate. Estoy aquí para ayudarte a encontrar la propiedad perfecta.',
      timestamp: new Date()
    },
    {
      id: 2,
      type: 'bot',
      content: '¿Qué tipo de propiedad estás buscando hoy? Puedo ayudarte con casas, departamentos, penthouses, lotes y más...',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Datos de propiedades extraídos del XML
  const properties = [
    {
      id: 46266,
      type: 'Single home',
      title: 'Disfruta de la tranquilidad de Campeche en esta casa de dos niveles',
      city: 'Campeche',
      bedrooms: 3,
      bathrooms: 2.5,
      area: 175,
      price: 5000000,
      currency: 'MXN',
      description: 'Casa recientemente remodelada con comodidad y espacios bien distribuidos en dos niveles.',
      amenities: ['Jardín', 'Aire acondicionado']
    },
    {
      id: 46269,
      type: 'Single home',
      title: 'Amplia propiedad histórica ideal para desarrollo residencial',
      city: 'Campeche',
      bedrooms: 20,
      bathrooms: 5,
      area: 800,
      price: 17000000,
      currency: 'MXN',
      description: 'Casona colonial en el centro histórico de Campeche, Patrimonio de la Humanidad.',
      amenities: ['Centro histórico', 'Valor patrimonial']
    },
    {
      id: 38010,
      type: 'Single home',
      title: 'Lujosa Villa de 3 Recámaras con Muros de Piedra en Tulum',
      city: 'Tulum',
      bedrooms: 3,
      bathrooms: 4.5,
      area: 400,
      price: 650000,
      currency: 'USD',
      description: 'Villa con muros de piedra y chukum, camas king-size y amplias áreas interiores.',
      amenities: ['Piscina', 'Jardín', 'Pet Friendly']
    },
    {
      id: 48664,
      type: 'Condo',
      title: 'Depto 1 Rec. Amueblado en Aldea Zama',
      city: 'Tulum',
      bedrooms: 1,
      bathrooms: 1,
      area: 55,
      price: 3100000,
      currency: 'MXN',
      description: 'Departamento amueblado en desarrollo de lujo cerca de las playas de Tulum.',
      amenities: ['Piscina', 'Jardín', 'Seguridad 24/7', 'Elevador']
    },
    {
      id: 49364,
      type: 'Penthouse',
      title: 'Depto 2 Rec. con Rooftop y Piscina Privada en Tulum',
      city: 'Tulum',
      bedrooms: 2,
      bathrooms: 1,
      area: 100,
      price: 315000,
      currency: 'USD',
      description: 'Moderno departamento con rooftop y piscina privada frente a Avenida Cobá.',
      amenities: ['Piscina privada', 'Rooftop', 'Elevador']
    },
    {
      id: 49880,
      type: 'Single home',
      title: 'Elegante Casa de 3 Recámaras en Aldea Zama, Tulum',
      city: 'Tulum',
      bedrooms: 3,
      bathrooms: 4,
      area: 344,
      price: 10500000,
      currency: 'MXN',
      description: 'Casa en la zona residencial más deseada de Tulum, ideal para rentas vacacionales.',
      amenities: ['Piscina', 'Jardín', 'Pet Friendly']
    },
    {
      id: 44167,
      type: 'Single home',
      title: 'Casa joya en el corazón de Mérida con piscina propia',
      city: 'Yucatan',
      bedrooms: 6,
      bathrooms: 6.5,
      area: 417,
      price: 9900000,
      currency: 'MXN',
      description: 'Impresionante casa de dos plantas con diseño espacioso y moderno.',
      amenities: ['Piscina', 'Jardín', 'Pet Friendly', 'Estacionamiento']
    },
    {
      id: 46389,
      type: 'Condo',
      title: 'Condo llave en mano de 1 habitación en Playa del Carmen',
      city: 'Playa del Carmen',
      bedrooms: 1,
      bathrooms: 1,
      area: 41.5,
      price: 2500000,
      currency: 'MXN',
      description: 'Condominio totalmente amueblado a cuadras de las mejores playas.',
      amenities: ['Piscina', 'Elevador', 'Pet Friendly']
    },
    {
      id: 50838,
      type: 'Residential Lot',
      title: 'Lote residencial en la privada, Aldea Zama',
      city: 'Tulum',
      bedrooms: 0,
      bathrooms: 0,
      area: 384.67,
      price: 280000,
      currency: 'USD',
      description: 'Lote exclusivo en comunidad privada y cerrada, ideal para construir.',
      amenities: ['Comunidad cerrada', 'Seguridad 24/7']
    }
  ];

  const propertyTypes = [
    { key: 'casa', label: 'Casa', icon: Home, filter: 'Single home' },
    { key: 'departamento', label: 'Departamento', icon: Building, filter: 'Condo' },
    { key: 'penthouse', label: 'Penthouse', icon: Building, filter: 'Penthouse' },
    { key: 'lote', label: 'Lote', icon: MapPin, filter: 'Residential Lot' },
    { key: 'estudio', label: 'Estudio', icon: Building, filter: 'Studio' }
  ];

  const quickResponses = [
    "Ver casas disponibles",
    "Departamentos en Tulum",
    "Propiedades con piscina",
    "¿Cuál es mi presupuesto?",
    "Hablar con un agente"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const formatPrice = (price, currency) => {
    const formatter = new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: currency === 'USD' ? 'USD' : 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
    return formatter.format(price);
  };

  const getBotResponses = (query) => {
    const lowercaseQuery = query.toLowerCase();
    
    // Respuestas más conversacionales
    if (lowercaseQuery.includes('hola') || lowercaseQuery.includes('buenos') || lowercaseQuery.includes('saludos')) {
      return ['¡Hola! 😊 Me da mucho gusto saludarte. ¿En qué puedo ayudarte hoy? ¿Buscas alguna propiedad en particular?'];
    }
    
    if (lowercaseQuery.includes('presupuesto') || lowercaseQuery.includes('precio') || lowercaseQuery.includes('costo')) {
      return [
        'Perfecto, hablemos de presupuesto 💰',
        'Tenemos propiedades desde $2,000,000 MXN hasta $3,300,000 USD. ¿Tienes algún rango en mente?',
        'También puedo mostrarte opciones según tu presupuesto. ¿Prefieres ver propiedades en pesos mexicanos o dólares?'
      ];
    }
    
    if (lowercaseQuery.includes('agente') || lowercaseQuery.includes('contacto') || lowercaseQuery.includes('hablar')) {
      return [
        'Claro, puedo conectarte con uno de nuestros agentes expertos 👨‍💼',
        'Contamos con agentes especializados en cada región. ¿Te interesa alguna zona en particular?',
        'Mientras tanto, ¿te gustaría que te muestre algunas propiedades que podrían interesarte?'
      ];
    }
    
    if (lowercaseQuery.includes('gracias')) {
      return ['¡De nada! 😊 Estoy aquí para ayudarte. ¿Hay algo más en lo que pueda asistirte?'];
    }
    
    return null;
  };

  const filterProperties = (query) => {
    const lowercaseQuery = query.toLowerCase();
    
    return properties.filter(property => {
      const matchesType = propertyTypes.some(type => 
        (lowercaseQuery.includes(type.key) || lowercaseQuery.includes(type.label.toLowerCase())) && 
        property.type === type.filter
      );
      
      const matchesCity = lowercaseQuery.includes('tulum') && property.city.toLowerCase().includes('tulum') ||
                         lowercaseQuery.includes('campeche') && property.city.toLowerCase().includes('campeche') ||
                         lowercaseQuery.includes('playa') && property.city.toLowerCase().includes('playa') ||
                         lowercaseQuery.includes('yucatan') && property.city.toLowerCase().includes('yucatan');
      
      const matchesAmenities = lowercaseQuery.includes('piscina') && property.amenities.some(a => a.toLowerCase().includes('piscina')) ||
                              lowercaseQuery.includes('jardín') && property.amenities.some(a => a.toLowerCase().includes('jardín')) ||
                              lowercaseQuery.includes('jardin') && property.amenities.some(a => a.toLowerCase().includes('jardín'));
      
      const matchesTitle = property.title.toLowerCase().includes(lowercaseQuery);
      const matchesDescription = property.description.toLowerCase().includes(lowercaseQuery);
      
      return matchesType || matchesCity || matchesAmenities || matchesTitle || matchesDescription;
    });
  };

  const addBotMessage = (content, delay = 1000) => {
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + Math.random(),
        type: 'bot',
        content,
        timestamp: new Date()
      }]);
      setIsTyping(false);
    }, delay);
  };

  const addPropertyResults = (filteredProperties, delay = 2000) => {
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + Math.random(),
        type: 'properties',
        content: filteredProperties,
        timestamp: new Date()
      }]);
    }, delay);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Verificar respuestas conversacionales primero
    const conversationalResponses = getBotResponses(inputValue);
    
    if (conversationalResponses) {
      conversationalResponses.forEach((response, index) => {
        addBotMessage(response, (index + 1) * 1200);
      });
    } else {
      // Filtrar propiedades
      const filtered = filterProperties(inputValue);
      
      if (filtered.length > 0) {
        addBotMessage(`¡Excelente! 🎉 Encontré ${filtered.length} propiedad${filtered.length > 1 ? 'es' : ''} que coincide${filtered.length > 1 ? 'n' : ''} con lo que buscas.`);
        addBotMessage('Aquí tienes las opciones disponibles:', 1500);
        addPropertyResults(filtered);
        addBotMessage('¿Te interesa alguna de estas propiedades? ¿O prefieres que busque algo más específico? 🤔', 3000);
      } else {
        addBotMessage('Hmm, no encontré propiedades que coincidan exactamente con esa búsqueda 🤔');
        addBotMessage('¿Podrías intentar con otros términos? Por ejemplo: "casa en Tulum", "departamento con piscina" o "lote en Aldea Zama"', 1500);
        addBotMessage('También puedo mostrarte todas nuestras propiedades disponibles si prefieres 😊', 2500);
      }
    }

    setInputValue('');
  };

  const handleQuickResponse = (response) => {
    setInputValue(response);
    // Auto-enviar después de un breve delay
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };

  const TypingIndicator = () => (
    <div className="flex justify-start mb-4">
      <div className="bg-white rounded-lg px-4 py-2 shadow-lg flex items-center space-x-1">
        <Bot className="w-4 h-4" style={{ color: '#ED1C24' }} />
        <div className="flex space-x-1">
          <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: '#151E48' }}></div>
          <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: '#151E48', animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: '#151E48', animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </div>
  );

  const PropertyCard = ({ property }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 mb-3 border border-gray-100">
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-800 line-clamp-2 flex-1 mr-2" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>{property.title}</h3>
          <span className="text-lg font-bold px-3 py-1 rounded" style={{ color: '#ED1C24', backgroundColor: '#FFF5F5' }}>
            {formatPrice(property.price, property.currency)}
          </span>
        </div>
        
        <div className="flex items-center mb-2" style={{ color: '#151E48' }}>
          <MapPin className="w-4 h-4 mr-1" style={{ color: '#ED1C24' }} />
          <span className="text-sm font-medium">{property.city}</span>
        </div>

        <p className="text-gray-700 text-sm mb-3 line-clamp-2" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>{property.description}</p>

        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          {property.bedrooms > 0 && (
            <div className="flex items-center px-2 py-1 rounded" style={{ backgroundColor: '#F0F8FF' }}>
              <Bed className="w-4 h-4 mr-1" style={{ color: '#151E48' }} />
              <span>{property.bedrooms} rec.</span>
            </div>
          )}
          {property.bathrooms > 0 && (
            <div className="flex items-center px-2 py-1 rounded" style={{ backgroundColor: '#F0F8FF' }}>
              <Bath className="w-4 h-4 mr-1" style={{ color: '#151E48' }} />
              <span>{property.bathrooms} baños</span>
            </div>
          )}
          {property.area > 0 && (
            <div className="flex items-center px-2 py-1 rounded" style={{ backgroundColor: '#F0F8FF' }}>
              <Square className="w-4 h-4 mr-1" style={{ color: '#151E48' }} />
              <span>{property.area}m²</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1 mb-3">
          {property.amenities.slice(0, 3).map((amenity, index) => (
            <span key={index} className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: '#FFEBE9', color: '#ED1C24' }}>
              ✨ {amenity}
            </span>
          ))}
        </div>

        <button className="w-full text-white py-3 rounded-lg transition-colors duration-200 text-sm font-bold hover:opacity-90" style={{ backgroundColor: '#ED1C24', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
          💬 Más información
        </button>
      </div>
    </div>
  );

  // Logo component
  const TMRELogo = () => (
    <div className="flex items-center space-x-2">
      <div className="relative">
        <div className="w-8 h-8 rounded-full border-2 flex items-center justify-center" style={{ borderColor: '#ED1C24', backgroundColor: 'white' }}>
          <Home className="w-4 h-4" style={{ color: '#ED1C24' }} />
        </div>
      </div>
      <div className="flex flex-col">
        <div className="text-white text-sm font-bold tracking-wide" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
          TOPMEXICO
        </div>
        <div className="text-white text-xs font-medium tracking-wide" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
          REAL ESTATE
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto h-screen flex flex-col" style={{ backgroundColor: '#FAFAFA' }}>
      {/* Header - Aplicando colores institucionales y tipografía Maven Pro */}
      <div className="text-white p-4 shadow-xl" style={{ background: 'linear-gradient(135deg, #151E48 0%, #1a2555 50%, #ED1C24 100%)' }}>
        <div className="flex items-center space-x-3">
          <TMRELogo />
          <div className="flex-1">
            <h1 className="text-xl font-bold tracking-wide" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>TOP MEXICO REAL ESTATE</h1>
            <p className="text-blue-100 text-sm flex items-center" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
              <Bot className="w-4 h-4 mr-1" />
              Ana - Asistente Virtual • En línea
            </p>
            <p className="text-xs italic mt-1" style={{ color: '#F9DC5C', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
              We make it happen!
            </p>
          </div>
          <div className="hidden md:flex items-center space-x-2 px-3 py-1 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#F9DC5C' }}></div>
            <span className="text-xs" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>Activo</span>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            {message.type === 'user' ? (
              <div className="flex items-end space-x-2 max-w-xs lg:max-w-md">
                <div className="text-white px-4 py-3 rounded-2xl rounded-br-md shadow-lg" style={{ backgroundColor: '#151E48', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                  {message.content}
                </div>
                <div className="p-1 rounded-full" style={{ backgroundColor: '#151E48' }}>
                  <User className="w-4 h-4 text-white" />
                </div>
              </div>
            ) : message.type === 'properties' ? (
              <div className="w-full max-w-2xl">
                <div className="grid gap-3">
                  {message.content.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex items-start space-x-2 max-w-xs lg:max-w-md">
                <div className="p-1 rounded-full" style={{ backgroundColor: '#ED1C24' }}>
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white text-gray-800 px-4 py-3 rounded-2xl rounded-bl-md shadow-lg border" style={{ borderColor: '#ED1C24', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                  {message.content}
                </div>
              </div>
            )}
          </div>
        ))}

        {isTyping && <TypingIndicator />}

        {/* Quick Response Buttons - Solo mostrar al inicio */}
        {messages.length <= 3 && !isTyping && (
          <div className="bg-white rounded-xl p-4 shadow-lg border-2" style={{ borderColor: '#ED1C24' }}>
            <p className="mb-3 text-sm font-bold" style={{ color: '#151E48', fontFamily: 'system-ui, -apple-system, sans-serif' }}>💬 Respuestas rápidas:</p>
            <div className="flex flex-wrap gap-2">
              {quickResponses.map((response, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickResponse(response)}
                  className="px-3 py-2 rounded-full text-sm transition-all duration-200 border font-medium hover:shadow-md"
                  style={{ 
                    backgroundColor: '#FFF5F5', 
                    color: '#ED1C24', 
                    borderColor: '#ED1C24',
                    fontFamily: 'system-ui, -apple-system, sans-serif'
                  }}
                >
                  {response}
                </button>
              ))}
            </div>
            <div className="mt-3 text-xs italic" style={{ color: '#151E48', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
              We make it happen! 🏠
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white border-t-2 p-4 shadow-xl" style={{ borderColor: '#ED1C24' }}>
        <div className="flex space-x-2 max-w-4xl mx-auto">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Escribe tu mensaje aquí... ej: 'casa en Tulum con piscina'"
            className="flex-1 border-2 rounded-full px-4 py-3 focus:outline-none focus:ring-2 transition-all duration-200"
            style={{ 
              borderColor: '#ED1C24', 
              fontFamily: 'system-ui, -apple-system, sans-serif',
              focusRingColor: '#ED1C24'
            }}
            disabled={isTyping}
          />
          <button
            onClick={handleSendMessage}
            disabled={isTyping || !inputValue.trim()}
            className="text-white p-3 rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:opacity-90"
            style={{ backgroundColor: '#ED1C24' }}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-center mt-2" style={{ color: '#151E48', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
          💡 Prueba preguntar: "departamento en Tulum", "casa con jardín", "¿cuánto cuesta?"
        </p>
        <div className="text-center mt-2">
          <p className="text-xs font-bold" style={{ color: '#ED1C24', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
            We make it happen! 🚀
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;