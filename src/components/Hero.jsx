import { useEffect, useRef, useState } from 'react';

const Hero = () => {
  const canvasRef = useRef(null);
  const [typingText, setTypingText] = useState('');
  
  useEffect(() => {
    // Typing Effect
    const phrases = ["Data Analyst", "Machine Learning Eng.", "Web Developer"];
    let currentPhraseIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const pauseTime = 2000;
    
    let timerId;
    
    const typeEffect = () => {
      const currentPhrase = phrases[currentPhraseIndex];
      
      if (isDeleting) {
        setTypingText(currentPhrase.substring(0, currentCharIndex - 1));
        currentCharIndex--;
      } else {
        setTypingText(currentPhrase.substring(0, currentCharIndex + 1));
        currentCharIndex++;
      }
      
      let speed = isDeleting ? deletingSpeed : typingSpeed;
      
      if (!isDeleting && currentCharIndex === currentPhrase.length) {
        speed = pauseTime;
        isDeleting = true;
      } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
        speed = 500;
      }
      
      timerId = setTimeout(typeEffect, speed);
    };
    
    timerId = setTimeout(typeEffect, 1000);
    return () => clearTimeout(timerId);
  }, []);

  useEffect(() => {
    // WebGL Shader Logic
    const canvas = canvasRef.current;
    if (!canvas) return;

    function syncSize() {
      const w = canvas.clientWidth || 1280;
      const h = canvas.clientHeight || 720;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(syncSize);
      ro.observe(canvas);
      // Cleanup observer not explicitly required here if the component unmounts it's garbage collected, 
      // but good practice to disconnect.
    }
    syncSize();

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    const vs = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;
    const fs = `precision highp float;
varying vec2 v_texCoord;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;

float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

void main() {
    vec2 uv = v_texCoord;
    vec2 p = (uv - 0.5) * u_resolution.xy / min(u_resolution.x, u_resolution.y);
    
    vec3 color = vec3(0.039, 0.039, 0.059);
    
    vec2 grid_uv = uv * 30.0;
    vec2 grid_id = floor(grid_uv);
    vec2 grid_st = fract(grid_uv) - 0.5;
    
    float h = hash(grid_id);
    float size = 0.02 + 0.03 * sin(u_time * 0.5 + h * 6.28);
    float dist = length(grid_st);
    
    vec2 mouse_uv = u_mouse / u_resolution;
    float mouse_dist = length(uv - mouse_uv);
    float mouse_influence = smoothstep(0.3, 0.0, mouse_dist);
    
    size += 0.05 * mouse_influence;
    
    float mask = smoothstep(size, size - 0.01, dist);
    vec3 dot_color = mix(vec3(0.023, 0.714, 0.831), vec3(0.231, 0.51, 0.965), uv.y);
    
    color = mix(color, dot_color, mask * (0.3 + 0.4 * h));
    
    float glow = 0.5 / (1.0 + length(p) * 2.0);
    color += dot_color * glow * 0.05;
    
    gl_FragColor = vec4(color, 1.0);
}`;

    function cs(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, cs(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, cs(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');

    let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
    
    const handleMouseMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        const nx = (event.clientX - rect.left) / rect.width;
        const ny = 1.0 - (event.clientY - rect.top) / rect.height;
        mouse.x = nx * canvas.width;
        mouse.y = ny * canvas.height;
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId;
    function render(t) {
      if (typeof ResizeObserver === 'undefined') syncSize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (uTime) gl.uniform1f(uTime, t * 0.001);
      if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
      if (uMouse) gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationFrameId = requestAnimationFrame(render);
    }
    render(0);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden" id="home">
      <div className="absolute inset-0 w-full h-full -z-10 opacity-60" style={{ display: 'block' }}>
        <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} width="1280" height="1024"></canvas>
      </div>

      <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full z-10 relative">
        <div className="flex flex-col gap-6 order-2 md:order-1 text-center md:text-left">
          <div>
            <h2 className="font-label-caps text-label-caps text-primary tracking-widest mb-2 uppercase">Welcome to my portfolio</h2>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-4">
              Hi, I'm <br/><span className="text-gradient">Salman Alfaris</span>
            </h1>
            <div className="font-headline-sm text-headline-sm text-on-surface-variant h-8">
              I specialize in <span className="text-primary typing-cursor">{typingText}</span>
            </div>
          </div>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg mx-auto md:mx-0">
            Transforming complex datasets into actionable insights through sophisticated analysis, machine learning models, and intuitive web interfaces.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start mt-4">
            <a className="bg-gradient-primary text-white font-label-caps text-label-caps px-8 py-3 rounded transition-all duration-300 glow-hover flex items-center gap-2 uppercase" href="/CV_Salman_Alfaris.pdf" download="CV_Salman_Alfaris.pdf">
              Download CV
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>download</span>
            </a>
            <a className="glass-card text-on-surface font-label-caps text-label-caps px-8 py-3 rounded transition-all duration-300 hover:border-primary hover:text-primary flex items-center gap-2 uppercase" href="#projects">
              View Projects
            </a>
          </div>
          <div className="flex gap-4 justify-center md:justify-start mt-6">
            <a className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all" href="#">
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>link</span>
            </a>
            <a className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all" href="https://github.com/zyraf13" target="_blank" rel="noopener noreferrer">
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>code</span>
            </a>
            <a className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all" href="mailto:salmanalfaris543@gmail.com">
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>mail</span>
            </a>
          </div>
        </div>

        <div className="order-1 md:order-2 flex justify-center items-center relative">
          <div className="absolute w-64 h-64 md:w-96 md:h-96 rounded-full border border-primary/20 animate-[spin_10s_linear_infinite]"></div>
          <div className="absolute w-72 h-72 md:w-[400px] md:h-[400px] rounded-full border border-primary/10 animate-[spin_15s_linear_infinite_reverse]"></div>
          
          <div className="w-64 h-64 md:w-80 md:h-80 relative z-10 glass-card rounded-full overflow-hidden p-2 flex items-center justify-center">
            <div className="w-full h-full object-contain" style={{ display: 'block' }}>
              <svg fill="none" height="400" viewBox="0 0 400 400" width="400" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="grad" x1="0%" x2="100%" y1="0%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#06b6d4', stopOpacity: 1 }}></stop>
                    <stop offset="100%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }}></stop>
                  </linearGradient>
                  <filter height="140%" id="glow" width="140%" x="-20%" y="-20%">
                    <feGaussianBlur result="blur" stdDeviation="15"></feGaussianBlur>
                    <feComposite in="SourceGraphic" in2="blur" operator="over"></feComposite>
                  </filter>
                </defs>
                <circle cx="200" cy="200" filter="url(#glow)" opacity="0.3" r="180" stroke="url(#grad)" strokeWidth="4">
                  <animate attributeName="r" dur="4s" repeatCount="indefinite" values="175;185;175"></animate>
                </circle>
                <g opacity="0.8">
                  <rect fill="url(#grad)" height="60" width="30" x="120" y="220">
                    <animate attributeName="height" dur="2s" repeatCount="indefinite" values="20;60;20"></animate>
                  </rect>
                  <rect fill="url(#grad)" height="100" width="30" x="165" y="180">
                    <animate attributeName="height" dur="2.5s" repeatCount="indefinite" values="40;100;40"></animate>
                  </rect>
                  <rect fill="url(#grad)" height="140" width="30" x="210" y="140">
                    <animate attributeName="height" dur="3s" repeatCount="indefinite" values="60;140;60"></animate>
                  </rect>
                  <rect fill="url(#grad)" height="80" width="30" x="255" y="200">
                    <animate attributeName="height" dur="2.2s" repeatCount="indefinite" values="30;80;30"></animate>
                  </rect>
                </g>
                <circle cx="200" cy="200" opacity="0.2" r="150" stroke="#94a3b8" strokeDasharray="5 5" strokeWidth="1"></circle>
                <circle cx="200" cy="50" fill="#06b6d4" r="8">
                  <animateTransform attributeName="transform" dur="10s" from="0 200 200" repeatCount="indefinite" to="360 200 200" type="rotate"></animateTransform>
                </circle>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
