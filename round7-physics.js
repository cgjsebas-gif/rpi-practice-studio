
(()=>{
 for(let k=2;k<=6;k++){
   const b=k+1,q=k*k,g=9.8,pi=Math.PI;
   function set(h,...rows){
     if(k===6&&!["measurement","vectors","gravitation","fluids"].includes(h))rows.pop();
     for(const [title,p,u,value,hint,reason,trap] of rows){
       const shown=Number(value.toPrecision(7));
       RoundSeven.add(h,title,p+" Answer in "+u+".",hint,[hint,reason+" Result ≈ "+shown+" "+u+"."],trap,
        {kind:"number",tool:"physics",type:"Numerical answer",units:u,value,answer:[String(shown)]});
     }
   }
   set("measurement",
   ["Survey scale",`On a 1:${500*k} map, a trail measures ${b} cm. Find its length.`,"m",5*k*b,"Multiply the measured length by the scale denominator.","Divide the resulting "+500*k*b+" cm by 100.","Convert centimeters once."],
   ["Tank inventory",`A liquid has density ${k}.25 g/cm³. Find the mass of ${b} L.`,"kg",(k+.25)*b,"One liter contains 1000 cubic centimeters.","The factors of 1000 cancel when converting grams to kilograms. Multiply density by liters.","A cubic centimeter is one milliliter."],
   ["Timing error",`A timer reads ${100*k+b} s for a known ${100*k} s interval. Find absolute percent error.`,"%",b/k,"Subtract the standard from the reading.","Divide the discrepancy of "+b+" seconds by the standard and multiply by 100.","Use the known value as denominator."]);
   set("vectors",
   ["Inclined projection",`Resolve (${5*k},${5*b}) N along the unit direction (−3/5,4/5). Find the signed component.`,"N",k+4,"Multiply corresponding components.","Add −"+3*k+" and "+4*b+".","Do not take the magnitude of the original vector."],
   ["Return leg",`Walk ${4*k} m west, ${3*b} m north and ${k} m east. Find the shortest distance home.`,"m",3*Math.hypot(k,b),"Combine the east-west legs first.","The remaining legs are "+3*k+" and "+3*b+" m. Take their hypotenuse.","Use displacement, not path length."],
   ["Third cable",`Two forces of ${k} N and ${2*k} N meet at 120°. What third force magnitude balances them?`,"N",Math.sqrt(3)*k,"The balancing vector opposes the resultant.","Add the squared magnitudes and twice their product times cos 120° = −1/2. Take the square root of "+3*q+".","Keep the negative cosine."]);
   set("kinematics",
   ["Elevated launch",`A ball launches horizontally at ${b} m/s from ${+(4.9*q).toFixed(1)} m. Find range without drag at g=9.8 m/s².`,"m",k*b,"Use vertical free fall to obtain time.","The square root of twice height over g gives "+k+" s. Multiply by horizontal speed.","Initial vertical speed is zero."],
   ["Variable acceleration",`Starting at −${k} m/s, a cart has a(t)=6t in SI units. Find displacement after ${b} s.`,"m",b**3-k*b,"Integrate acceleration to obtain 3t²−"+k+".","Integrate again from zero to the final time to get t³−"+k+"t.","Keep the initial velocity term."],
   ["Last second",`A stone drops from rest for ${b} s at g=9.8 m/s². Find distance during its last second.`,"m",4.9*(2*k+1),"Compute fall distances at consecutive times.","Subtract 4.9 times "+q+" from 4.9 times "+b*b+".","The last second starts in motion."]);
   set("forces",
   ["Lift scale",`A ${10*k} kg load descends while slowing at ${b} m/s². Find the scale reading at g=9.8 m/s².`,"N",10*k*(g+b),"Acceleration points upward.","Solve N−mg=ma by multiplying mass by 9.8+"+b+".","Velocity and acceleration oppose here."],
   ["Linked carts",`A ${k} kg cart pulls a ${b} kg cart with a light cord. A horizontal ${5*(k+b)} N force drives the first on frictionless rails. Find tension.`,"N",5*b,"Divide external force by combined mass.","Only tension accelerates the trailing cart at 5 m/s². Multiply by its mass.","Isolate the trailing cart."],
   ["Ramp friction",`A ${k} kg block slides down a ramp with sin θ=0.6 and μₖ=0.25. Find net downhill force at g=9.8 m/s².`,"N",.4*k*g,"The normal force is 0.8mg.","Subtract 0.25 times normal force from 0.6mg.","Friction depends on the normal component."]);
   set("circular",
   ["Rotor limit",`A rider stays against a vertical rotating wall of radius ${k} m with static friction coefficient 0.4. Minimum speed without sliding at g=9.8 m/s²?`,"m/s",Math.sqrt(g*k/.4),"At threshold friction balances weight.","Set 0.4mv²/r=mg and take the positive square root.","The normal force points inward."],
   ["Hill crest",`A ${10*k} kg cart crosses a convex crest at ${2*k} m/s with radius ${q} m. Find normal force at g=9.8 m/s².`,"N",58*k,"Take downward as radial positive.","Subtract mv²/r from weight using v²/r=4 m/s².","The track pushes up."],
   ["Spin cycle",`A mark ${k} m from an axis covers ${b} revolutions in 10 s uniformly. Find speed.`,"m/s",pi*k*b/5,"Compute distance per turn.","Multiply 2πr by turns and divide by ten.","Revolutions are not radians."]);
   set("energy",
   ["Lossy descent",`A sled starts from rest and loses 25% of its released gravitational energy descending ${k} m vertically. Final speed at g=9.8 m/s²?`,"m/s",Math.sqrt(1.5*g*k),"Retain 75% as kinetic energy.","Equate half speed squared to 0.75gh and take the positive root.","Energy fraction is not speed fraction."],
   ["Power stroke",`An ideal motor supplies constant power ${100*k} W for ${b} s to a ${2*k} kg cart initially moving at 10 m/s. Find final speed without losses.`,"m/s",10*Math.sqrt(b+1),"Work equals power times time.","Add twice work over mass to 100 then take the square root.","Add kinetic energies before computing speed."],
   ["Force integral",`In SI units F(x)=${k}x²−2 acts along x. Find work from x=1 to x=3.`,"J",26*k/3-4,"Integrate force over position.","Evaluate "+k+"x³/3−2x at 3 and subtract its value at 1.","Include both bounds."]);
   set("momentum",
   ["Recoil split",`A resting body splits into ${k} kg and ${b} kg pieces. The lighter moves east at ${3*b} m/s. Find the heavier piece’s signed velocity, east positive.`,"m/s",-3*k,"Initial momentum is zero.","Negate the light piece’s momentum and divide by the heavier mass.","Velocities have opposite signs."],
   ["Triangular pulse",`A force rises linearly from zero to ${20*k} N then falls linearly to zero in a total of ${b} ms. Find impulse.`,"N*s",k*b/100,"Take the area of the force-time triangle.","Multiply half the peak by duration divided by 1000.","Convert milliseconds."],
   ["Elastic target",`A ${k} kg cart moving at ${2*k+1} m/s hits a stationary ${b} kg cart elastically in one dimension. Find target speed.`,"m/s",2*k,"Relative separation speed equals approach speed.","Combine that condition with momentum conservation to multiply incident speed by twice projectile mass over total mass.","The carts do not stick."]);


   set("rotation",
   ["Coasting wheel",`A wheel slows uniformly from ${4*k} rad/s to rest in ${b} s. Find angular travel.`,"rad",2*k*b,"Average the endpoint angular speeds.","Multiply half the initial angular speed by the stopping time.","Final speed is zero."],
   ["Rolling hoop",`A thin hoop of mass ${k} kg rolls without slip at ${b} m/s. Total kinetic energy?`,"J",k*b*b,"Use I=mr² and ω=v/r.","The rotational and translational halves are equal. Add them to get mv².","Include center-of-mass motion."],
   ["Belt drive",`A pulley of radius ${k} cm turns at ${3*b} rad/s. A belt drives a pulley of radius ${b} cm without slip. Find its angular speed.`,"rad/s",3*k,"The rim speeds agree.","Divide the first angular speed times first radius by the second radius.","Angular speeds differ."]);
   set("torque",
   ["Beam support",`A horizontal uniform ${k} kg beam of length 4 m is hinged at left. A ${b} kg load rests 3 m from left. Find vertical support force at right at g=9.8 m/s².`,"N",g*(2*k+3*b)/4,"Balance moments about the hinge in static equilibrium.","Add the weights times their arms of 2 and 3 m respectively and divide by 4 m.","Include beam weight."],
   ["Spindle",`A rotor with inertia ${k} kg·m² accelerates at ${b} rad/s² against a resisting torque of 3 N·m. Find drive torque.`,"N*m",k*b+3,"Net torque equals inertia times angular acceleration.","Add 3 to the required net torque.","Resistance opposes the drive."],
   ["Couple",`Opposite horizontal forces of ${10*k} N have lines of action ${b} cm apart. Find torque magnitude of this couple.`,"N*m",k*b/10,"Take moments about one force’s line.","Multiply the other force by separation in meters.","Use full separation once."]);
   set("angular-momentum",
   ["Contracting rotor",`An isolated rotor changes inertia from ${3*k} to ${k} kg·m² while initially spinning at ${b} rad/s. Find final angular speed.`,"rad/s",3*b,"Conserve Iω.","Multiply initial speed by the inertia ratio of three.","Energy can change through internal work."],
   ["Torque pulse",`Initially Lz=−${k} kg·m²/s. Net z torque is 4t in SI units for 0≤t≤${b}. Find final Lz.`,"kg*m^2/s",2*b*b-k,"Angular impulse is the integral of torque.","Add twice the squared end time to the signed initial momentum.","Preserve initial sign."],
   ["Orbital component",`A ${k} kg particle at (2,3,0) m has velocity (${b},1,0) m/s. Find angular momentum z component about the origin.`,"kg*m^2/s",k*(2-3*b),"Use the z component of r × p.","Multiply mass by 2 times 1 minus 3 times "+b+".","Cross-product order sets sign."]);
   set("gravitation",
   ["Altitude scaling",`Surface gravity is 12 m/s² on a spherical world of radius R. Find gravitational force magnitude on ${b} kg at altitude ${k}R.`,"N",12/b,"Use distance from the center.","Divide surface gravity by "+b*b+" and multiply by mass.","Add one radius to altitude."],
   ["Period law",`Two test masses orbit one star on circles. Inner period is ${b} h and outer radius is ${q} times inner. Find outer period.`,"h",b*q*k,"For a common star T² scales as r³.","Multiply the inner period by the radius ratio raised to 3/2.","Use the period ratio, not its square."],
   ["Potential climb",`A ${k} kg probe moves from radius R to ${b}R where GM/R=100 J/kg. Find the increase in gravitational potential energy.`,"J",100*q/b,"Use U=−GMm/r.","Subtract initial energy from final to obtain 100 times mass times (1−1/"+b+").","Energy increases outward."]);
   set("oscillations",
   ["Pendulum change",`A small-angle pendulum has period ${b} s. Its length is multiplied by ${q} at unchanged gravity. New period?`,"s",b*k,"Period scales as square root of length.","Multiply by the positive square root of "+q+".","Mass is irrelevant."],
   ["Restoring acceleration",`A harmonic oscillator has period 2π/${k} s and amplitude ${b} m. Find maximum acceleration magnitude.`,"m/s^2",q*b,"Convert period to angular frequency.","Multiply amplitude by squared angular frequency "+q+".","Use angular frequency twice."],
   ["Turning energy",`A ${100*k} N/m spring oscillator has amplitude ${2*b} cm. Find kinetic energy halfway from equilibrium to a turning point.`,"J",.015*k*b*b,"Potential energy is quadratic in displacement.","Three quarters of half stiffness times squared amplitude in meters remains kinetic.","Half displacement stores one quarter of the energy."]);
   set("waves",
   ["Beat pair",`A stationary tone of ${100*k} Hz beats with a higher tone ${b} times per second. Find the higher frequency.`,"Hz",100*k+b,"Beat rate equals absolute frequency difference.","Add the measured beat rate to the lower tone.","Choose the higher branch."],
   ["Traveling phase",`A wave has phase ${k}πx−${6*b}πt in SI units. Find propagation speed.`,"m/s",6*b/k,"Hold phase fixed and differentiate in time.","Divide angular frequency by wave number. Cancel π.","Phase speed is not transverse velocity."],
   ["Echo delay",`A sonar pulse returns after ${b} tenths of a second in water at 1500 m/s. Find reflector distance.`,"m",75*b,"Convert tenths to seconds.","Multiply by speed and halve for the return journey.","The echo travels twice the distance."]);
   set("fluids",
   ["Floating block",`A ${k} m³ block floats with ${10*b}% of its volume above water of density 1000 kg/m³. Find block mass.`,"kg",100*k*(10-b),"Mass equals displaced water mass.","Multiply total volume by submerged fraction and water density.","Use the submerged portion."],
   ["Hydraulic jack",`An ideal jack has output piston diameter ${k} times input diameter. Find output force for ${10*b} N input at equal elevation.`,"N",10*b*q,"Both pistons experience equal gauge pressure.","Multiply input force by squared diameter ratio.","Use area ratio."],
   ["Drain flow",`A tank of constant horizontal area ${k} m² has no inflow and level falling at ${b} mm/s. Find positive discharge.`,"L/s",k*b,"Volume rate equals surface area times level speed.","A millimeter across one square meter is one liter. Multiply the two numbers.","Report outflow as positive."]);
 }
})();

