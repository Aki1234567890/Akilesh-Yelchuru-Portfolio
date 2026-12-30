const capabilities = [
    ['simulation', 'Simulation & Analysis', 'Computational and analytical modeling of aerodynamic, structural, propulsion and orbital systems to evaluate performance and inform engineering decisions.', ['MATLAB','ANSYS','OpenFOAM','CFD','FEA','6-DOF']],
    ['cad', 'CAD & Mechanical Design', 'Mechanical design, parametric modeling, structural development and assembly integration across aerospace and robotic hardware.', ['Fusion 360','Siemens NX','Creo','Assemblies','Prototyping']],
    ['controls', 'Controls & Data Systems', 'Dynamic system control, sensor integration, embedded logic and data processing for autonomous aerospace and robotic systems.', ['Simulink','PID','ADCS','Sensors','Telemetry']],
    ['testing', 'Testing & Validation', 'Experimental testing, instrumentation, performance measurement and model validation to assess engineering designs under real operating conditions.', ['Instrumentation','DAQ','Flight Testing','Verification']],
    ['systems', 'Systems Engineering & Mission Design', 'Requirements-driven system architecture, subsystem integration, mission planning and technical decision-making for complex engineering programs.', ['Requirements','Trade Studies','FMEA','Integration','Mission Design']]
];
const assignments = {
    'raptor': {simulation:'Aerodynamic and UAV propulsion analysis',systems:'Rocket-assisted UAV mission and subsystem integration'},
    'lunabotics': {cad:'Quad-screw drivetrain, auger and chassis integration',simulation:'Drivetrain modeling and structural FEA',testing:'Regolith excavation prototype comparison'},
    'panther-rocket-lab': {simulation:'Aerodynamics, propulsion and flight-performance assessment',testing:'Developmental flight testing and simulation correlation',controls:'Flight telemetry collection and data interpretation'},
    'bifrost': {systems:'Lunar PNT architecture and mission trades',simulation:'Orbital coverage and navigation modeling concepts'},
    'venus-aerobot': {systems:'Atmospheric mission architecture and subsystem interfaces',cad:'Mechanical structure, packaging and material selection'},
    'orbit-optimization': {simulation:'Coupled low-thrust orbit and mass propagation'},
    'adcs': {controls:'Attitude control, target tracking and reaction-wheel constraints',simulation:'Rigid-body dynamics and orbital geometry simulation'},
    'glider': {cad:'Wing, fuselage and stabilizer design',simulation:'Glide performance and aerodynamic trade studies'},
    'nar-l1': {testing:'Preflight verification, physical flight and recovery',cad:'Rocket fabrication and mechanical assembly'},
    'self-balancing-rocket': {controls:'Inertial sensing and embedded feedback',cad:'Electromechanical actuator and vehicle design'},
    'vex-u-robotics': {cad:'Mechanism packaging and competitive robot design',testing:'Reliability and maintainability in competition hardware'},
    'vex-u-over-under': {cad:'Drivetrain, Triball handling and climbing arm integration',testing:'Subsystem testing and competition iteration'},
    'hubble-cad': {cad:'Parametric component modeling and hierarchical assemblies'},
    'vise': {cad:'Threaded actuation, guided translation and workholding interfaces'},
    'virtual-motor': {simulation:'Proposed performance estimation and uncertainty propagation'}
};
const legacyCategories = {'simulation-modeling':'simulation','aerodynamics':'simulation','aerodynamics-flight-systems':'simulation','structural-analysis':'simulation','structural-analysis-fea':'simulation','cad-mechanical-design':'cad','controls-data-systems':'controls','systems-engineering':'systems'};
function categoryId(id) { return legacyCategories[id] || id; }
function initCapabilities() {
    const grid = document.querySelector('.capabilities-five');
    if (!grid) return;
    const layout = new URLSearchParams(location.search).get('layout');
    grid.dataset.layout = ['a','b','c'].includes(layout) ? layout : 'b';
    const list = document.querySelector('#selected-list');
    const filters = document.querySelector('#capability-filters');
    const apply = id => {
        for (const link of list.querySelectorAll('a')) {
            const key = new URL(link.href).searchParams.get('id');
            link.hidden = id !== 'all' && !assignments[key]?.[id];
        }
        for (const btn of filters.querySelectorAll('button')) btn.setAttribute('aria-pressed',String(btn.dataset.category === id));
    };
    for (const [id,title] of [['all','All projects'],...capabilities]) {
        const btn = document.createElement('button');
        btn.type = 'button'; btn.dataset.category = id; btn.textContent = title;
        btn.addEventListener('click',()=>apply(id)); filters.append(btn);
    }
    apply('all');
}
document.addEventListener('DOMContentLoaded',initCapabilities);
