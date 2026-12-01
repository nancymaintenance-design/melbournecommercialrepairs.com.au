const {serviceSlugs} = require('./site-data.cjs');
const serviceArt = name => '/assets/service-reference-v1/' + name + '.webp';
const noteArt = name => '/assets/news-technical/' + name + '.webp';

const categories = {
 building: ['建筑主体与日常维修','Building repairs','building-maintenance'],
 envelope: ['屋顶、防水与建筑修复','Roofing & waterproofing','roofing-waterproofing'],
 electrical: ['商业电气与照明','Electrical & lighting','electrical-lighting'],
 plumbing: ['水管、排水与燃气','Plumbing & drainage','plumbing-drainage-gas'],
 hvac: ['空调与楼宇设备系统','HVAC & building systems','hvac-building-systems'],
 fire: ['消防、安防与门禁','Fire & access','fire-security-access'],
 landscape: ['商业园林绿化与灌溉','Landscaping & irrigation','landscaping-irrigation'],
 signage: ['广告标识与外立面','Signs & façades','signage-wayfinding'],
 interiors: ['室内装饰与隔断','Interiors & partitions','fit-outs-make-good'],
 floors: ['地面与墙面系统','Floor & wall systems','fit-outs-make-good'],
 doors: ['门窗与五金','Doors, windows & hardware','building-maintenance'],
 urgent: ['紧急抢修','Urgent repairs','plumbing-drainage-gas']
};

const articles = [
 {
  slug:'window-wall-water-ingress', category:'envelope', image:noteArt('window-sill'), colour:'orange',
  heroAlt:['窗墙接缝剖面示意，积水沿窗台排水槽排向室外。','Illustrative window–wall section with water draining outwards through the sill channel.'],
  title:['窗墙接缝渗漏：\n水路径与排水构造','Window–wall leaks:\nTracing the drainage path'],
  summary:['窗边水痕只能说明水从哪里显现。我们把降雨条件、窗墙接口与内部排水连起来，找出值得验证的入水路径。','A stain by a window shows where water surfaced. We match rain exposure, the window–wall junction and internal drainage to identify a path worth testing.'],
  keywords:[['表面密封','Face seal'],['窗墙接口','Window–wall junction'],['内部排水','Internal drainage']],
  mechanism:[
   ["窗边积水先要区分三个位置：雨水进入外层的位置、它在构造中移动的路线，以及最后出现水痕的位置。风压能把水推入很窄的缝隙。水随后可以沿窗框槽、窗台泛水或立面空腔移动，最后从低处接缝或内衬板渗出。我们沿这三个位置查找证据，避免把水痕直接当作补胶位置。","A window leak has three locations to account for: where water crosses the outside layer, how it travels through the assembly and where it finally appears. Wind pressure can drive rain into a narrow joint. The water can then follow a frame channel, sill flashing or façade cavity before surfacing at a lower joint or lining. We look for evidence at each point before choosing where to repair."],
   ["在有组织排水的接口中，外层挡掉大部分雨水，进入的少量水经窗台排出，内侧气密层则影响接缝两边的气流和压差。核对窗系统图纸后，我们会看排水口能否通向室外、泛水端部能否挡住横向水流，以及窗框与内侧空气层是否连续。只在表面补胶，可能同时封住本来有效的出水路径。","In a drained junction, the outer layer sheds most rain, the sill drains water that gets past it and the inner air seal influences airflow and pressure across the joint. Once we know how the window was detailed, we check that outlets actually reach the exterior, flashing ends stop sideways flow and the frame connects to the inner air barrier. Resealing the face can inadvertently block a working outlet."]
  ],
  evidence:[
   [['补胶后同处复发','Stain recurs after resealing'],['相邻接口进水或排水受阻','Adjacent entry or restricted drainage'],['我们对照旧维修边界、泄水口及水痕先后。','We compare the old repair boundary, outlets and order in which stains appear.']],
   [['仅迎风雨时出现','Appears in wind-driven rain'],['压差与暴露方向影响','Pressure and exposure direction'],['我们记录风向、降雨与出现时间；我们区分凝结水。','We log wind direction, rain and onset, and check for condensation.']],
   [['喷水后室内没有水痕','No interior stain on wetting'],['范围、压力或持续时间不同','Different area, pressure or duration'],['我们记录测试位置和条件，并列明其他待复核的部位。','We record where and how we tested, and identify any other areas that still need checking.']]
  ],
  methods:[
   [['局部修复密封','Repair an isolated seal'],['这种做法适用于局部失效已经定位且排水路径完整的接缝。我们先核对兼容性和接缝变形，保留泄水口。','We use where evidence isolates a failed seal and confirms a working drain path. We check compatibility and joint movement and keep weeps open.']],
   [['恢复泛水及排水','Restore flashing and drainage'],['若水滞留在框槽或进入后方空腔，我们分区检查泛水搭接、端部及排水出路，并安排专业人员检查隐蔽节点。','Where water sits in a channel or reaches the cavity, we investigate flashing laps, ends and outlets by zone. We arrange a specialist assessment of concealed details.']]
  ],
  judgement:{
   heading:["什么时候需要检查相邻立面","When to investigate the adjoining façade"],
   body:[
    ["我们按楼层、立面朝向和降雨时间对照现场照片。低处窗台先湿时，我们检查框槽、泛水端部和泄水口。水痕从窗头或较高板缝开始，或只在特定风向复发时，我们把上方立面接缝一并纳入漏水调查。","We compare site photos by floor level, façade exposure and rainfall timing. If the sill wets first, we inspect the frame channel, flashing ends and weep outlets. If staining starts at the window head or a higher panel joint, or only returns in rain from one direction, we include the façade joints above in our leak investigation."],
    ["单独淋湿一个节点，只能说明该节点在当次条件下的表现。在现场条件允许时，我们安排合适的专业人员分区复查，并记录湿润顺序、持续时间及是否施加压差。否则某次喷水未复发，不能排除原风雨条件才会启动的路径。","Wetting one detail tells us how that detail behaved under those test conditions. Where testing can be done safely, we arrange for a suitably qualified person to test by zone. We record which zones were wetted, the sequence and duration, and whether a pressure difference was applied. A negative result under spray alone can leave a wind-driven pathway unresolved."]
   ]
  },
  verification:[
   ["交接时，我们记录修复部位、未打开的节点、排水口状态与复测条件，并在完工照片中拍清排水出口和新做的密封。我们对照修前条件，分别记录已复现并处理的路径，以及仍需在相似风雨中复核的位置。","At handover we record the repaired detail, unopened junctions, condition of drains and retest conditions. Our completion photos show the drainage outlet as well as the new seal. We compare the result with the original conditions and identify paths that were reproduced and resolved, and any locations still to be checked in similar weather."]
  ],
  faq:[
   [['水痕位置就是入水点吗？','Is the stain the entry point?'],['水可以沿接口或空腔迁移。我们会把水痕出现的时间与上游可能进水的节点对照。','Water can travel along a junction or cavity. We compare when the stain appeared with the details where water could have entered upstream.']],
   [['补胶后没再漏就能验收吗？','Is the absence of a leak after resealing enough?'],['我们记录复查时实际遇到的天气或测试条件，并注明验证范围，尤其是原来只有迎风雨才出现的渗漏。','We record the weather or test conditions and what the check covered, particularly where the original leak occurred only in wind-driven rain.']]
  ],
  related:['recurring-faults-maintenance','resilient-floor-moisture'], secondary:'building-maintenance'
 },
 {
  slug:'uneven-hvac-zones',category:'hvac',image:noteArt('hvac-rooftop'),colour:'blue',
  title:['空调冷热不均：\n供风与控制诊断','Uneven HVAC temperatures:\nAirflow and controls'],
  summary:['同一时段有房间太热、也有房间太冷时，我们先核对分区需求和末端响应，再判断是否需要调风量。','When some rooms run hot while others run cold, we check zone demand and terminal response before deciding whether to rebalance airflow.'],
  keywords:[['分区负荷','Zone load'],['可变风量','Variable air volume'],['趋势记录','Trend logs']],
  mechanism:[
   ["我们先把投诉对应到实际末端箱，核查当前分隔、使用人数和传感器位置，再看同一时段的送风温度与控制请求。冷热不均可能来自区域负荷变化，也可能是风阀实际开度、风量传感器读数或再热状态与指令不符。只看墙上的设定值，会漏掉这些差异。","We map the complaint to the actual terminal unit and check the current layout, occupancy and sensor position before looking at supply temperature and the call for cooling or heat at the same time. Uneven conditions may reflect changed loads, or a mismatch between damper movement, indicated airflow, reheat state and their commands. The wall setpoint alone misses those differences."],
   ["在可变风量系统里，控制器根据温度需求调节风阀。传感器偏差可能使显示风量很稳定，实际风量却不正确。再热阀关不严时，末端也可能在请求冷量的同时把送风加暖。我们把温度、设置、风量、风阀指令及末端出风温度放在同一时间轴上，先查异常从哪一步开始。","A VAV controller moves the damper in response to zone demand. A biased airflow sensor can show a steady reading while the actual flow is wrong. A leaking reheat valve can warm the discharge air even while the zone calls for cooling. Lining up the temperature, setpoint, airflow, damper command and discharge temperature helps us see where the response went off track."]
  ],
  evidence:[
   [['单区午后过热','One zone overheats in the afternoon'],['太阳得热或分区负荷改变','Solar gain or a changed zone load'],['我们对照朝向、遮阳、使用率和送风趋势。','We compare aspect, shading, occupancy and supply trends.']],
   [['指令升高、风量无变化','Airflow does not follow the command'],['末端风阀、压力或量测问题','Damper, pressure or measurement fault'],['我们对照指令与反馈；由暖通人员复核末端实测。','We compare command and feedback and have the terminal reading checked.']],
   [['相邻分区同时制冷和再热','Adjacent zones cool and reheat together'],['设定、逻辑或传感器偏差','Setpoints, logic or sensor bias'],['我们核对控制序列和再热阀状态。','We check the control sequence and reheat valve status.']]
  ],
  methods:[
   [['校核控制再观察','Correct controls and observe'],['若趋势显示传感器异常或指令没有正确响应，我们先复核校准和运行序列。','Where trends point to a bad reading or response, we check sensor accuracy and the sequence first.']],
   [['调平衡或评估分区','Rebalance or assess zoning'],["我们先核对控制和末端机械部件，再把实测风量与设计风量对照，判断是否需要重新调平衡。办公室用途或隔断有变动时，我们会结合新版平面和实际人数复核冷热负荷与新风需求。","Once we’ve checked the controls and terminal hardware, we compare measured and design airflows to establish whether rebalancing is needed. When office use or partitions have changed, we review the loads and outdoor air needs against the current layout and occupancy."]]
  ],
  judgement:{
   heading:["怎样区分末端故障与公共静压问题","Distinguishing a terminal fault from shared pressure"],
   body:[
    ["一处偏离时，我们优先看该末端的风量测点、风阀与出风温度。多个末端在同一时段偏离时，我们也核对共用风管静压、机组状态及运行时段，再与同一系统内运行正常的邻区对照，判断问题是局部还是系统性的。","If one zone deviates, we start with that terminal’s airflow point, damper and discharge temperature. If several deviate together, we check shared duct static pressure, plant state and scheduling as well. We compare a neighbouring zone served by the same system to see whether the problem is local or affects the system more widely."],
    ["我们先复核测量，再决定调风量。控制界面显示风阀已开，只代表控制系统看到了一个状态或发出了指令。末端流量与反馈不一致时，应由暖通人员在代表性负荷下核实，避免用永久提高风压掩盖传感器或执行器问题。","We check the measurement before rebalancing. A damper shown as open on screen may reflect a control point rather than confirmed airflow. Where feedback and flow disagree, we have an HVAC specialist check the terminal under a representative load before raising system pressure to compensate for a bad sensor or actuator."]
   ]
  },
  verification:[
   ["验收记录应保留受影响区及对照区的占用状态、设置、室温、风量和出风温度，并标明末端与楼宇控制点编号。尽量复查原投诉时段。若只完成一个季节或负荷范围内的复核，就在交接中圈出剩余工况。","We record occupancy, setting, room temperature, airflow and discharge temperature for the affected and comparison zones, with the terminal and building controls point IDs. We recheck during the original complaint period where possible. If the check covered only one season or load range, we record the conditions still to be checked."]
  ],
  faq:[
   [['调低公共设定值能解决吗？','Will lowering the common setpoint fix it?'],['调低设定值会影响其他区域，还可能增加同时制冷和再热。我们会先判断问题出在单个分区还是整个系统。','It can affect other zones and increase simultaneous cooling and reheat. We first establish whether the issue is local or system-wide.']],
   [['有趋势记录还需要现场读数吗？','Do trend logs replace site readings?'],["我们用趋势记录对照故障发生的时间，再在末端核对风量和风阀状态，以便区分传感器漂移和反馈异常。","We use trend logs to establish when the fault occurred, then check airflow and damper position at the terminal to separate sensor drift from misleading feedback."]]
  ],
  related:['partition-head-movement','recurring-faults-maintenance']
 },
 {
  slug:'led-flicker-drivers-controls',category:'electrical',image:noteArt('led-suspended'),colour:'orange',
  title:['LED 闪烁：\n驱动与控制因素','LED flicker:\nDrivers and controls'],
  summary:['我们对照灯具分布、调光状态和出现时刻，区分单灯驱动故障、控制不匹配与共用供电问题。','We compare which fittings flicker, at what dimming level and when, to distinguish local driver faults, control mismatches and shared supply problems.'],
  keywords:[['时间光调制','Temporal light modulation'],['驱动器','LED driver'],['调光负载','Dimming load']],
  mechanism:[
   ["LED 光输出会随驱动电流变化。电流纹波、调光波形，以及驱动与控制器相互作用，可能造成不同形式的时间光调制。肉眼在静止时察觉的闪烁、移动物体出现的断续影像和手机摄像条纹，观察条件不一样。我们先问清是人眼不适、转动部件看起来断续，还是只有录像异常。","LED output responds to changes in drive current. Driver ripple, the dimming waveform and interactions between controls and drivers can all modulate the light over time. Flicker seen while stationary, a broken-up image of a moving object and banding on video show up under different conditions. We first establish whether the problem is visual discomfort, an effect on moving objects or something only the camera records."],
   ["我们先记录哪些灯、在哪个时段和调光档位闪烁。单盏灯预热后异常时，我们排查驱动、接触和散热。共用调光命令的一组灯同时异常时，我们转向控制状态和供电检查，并区分肉眼所见与相机逐行读取形成的条纹。","We note which fittings flicker, when it happens and at what dimming level. If one fitting misbehaves after warming up, we look at its driver, connections and heat. If a whole group on the same dimming command changes together, we check the control state and supply. We distinguish visible flicker from camera banding."]
  ],
  evidence:[
   [['仅最低亮度闪烁','Only flickers at low dim levels'],['配对兼容或低端运行不稳','Compatibility or low-end instability'],['列出灯具、驱动和控制器型号，记录出现档位。','We record fitting, driver and controller models and the level where it starts.']],
   [['一个灯具预热后闪烁','One fitting flickers after warm-up'],['局部驱动、连接或温升','Local driver, connection or heat'],['我们安排电工对照同型号邻灯及现场温度。','We arrange for an electrician to compare nearby like fittings and operating temperature.']],
   [['整组同时闪烁','A group changes together'],['公共控制或供电异常','Shared control or supply problem'],['时间对照控制日志与相邻回路。','We correlate timing with control logs and nearby circuits.']]
  ],
  methods:[
   [['匹配控制组合','Match the control pair'],['我们安排持证电工核对驱动、调光方式与负载要求，再验证选定组合覆盖实际运行范围。','We arrange for a licensed electrician to check drivers, dimming method and load requirements, then verify the intended combination across the operating range.']],
   [['分区定位再更换','Isolate the fault before replacement'],['单灯有明确证据时针对灯具处理；多组同步异常时先定位公共环节，避免批量换灯掩盖原因。','We target the individual fitting where evidence supports it. For synchronised symptoms, we locate the shared cause before a bulk replacement.']]
  ],
  judgement:{
   heading:["低亮度才闪时，先验证配对","If flicker starts at low dim levels, check the pairing"],
   body:[
    ["我们记录触发闪烁的亮度区间、灯具和驱动型号、控制协议，以及同组其他灯具是否同步。我们安排持牌电工核对兼容性和现场条件。我们记录这套灯具、驱动器和控制装置组合的稳定运行区间与测试结果。我们用实际负载验证驱动器在这套灯具上的表现。","We record the dimming level that triggers flicker, the fitting and driver models, the control type and whether nearby fittings flicker at the same time. We arrange a licensed electrician to check compatibility, test the actual load and confirm the stable dimming range."],
    ["若用途涉及拍摄，约定现场摄像设备与设置，在该用途下单独检查。若关注视觉影响，则让专业人员用适当的光测量方式评价。一次手机消除条纹的设置变化，只回答那台设备在当次设置下的问题。","For filming spaces, we agree on the camera and settings and check that use separately. If visual effects on occupants are the concern, we arrange an appropriate light measurement. A camera setting that removes banding answers only how that camera behaved with those settings."]
   ]
  },
  verification:[
   ["我们复核从启动到稳定运行的表现、使用中的调光区间，以及开关或传感器触发后是否复发。我们归档实际安装的灯具、驱动和控制配置，标注测试时段和应用条件。重复发生时，后续人员可以对照这一组记录。","We recheck start-up, steady operation and the dimming range actually used, including what happens after switching or a sensor trigger. We file the installed fitting, driver and control combination with the test period and application conditions so a future call-out can use the same baseline."]
  ],
  faq:[
   [['视频出现条纹代表灯具一定坏了吗？','Do video bands prove a fitting is faulty?'],['拍摄设置也会影响条纹。我们把视频作为线索，结合现场观察和测量结果判断。','Camera settings affect banding. We use the video as a clue and compare it with site observations and measurements.']],
   [['同瓦数的驱动器可以互换吗？','Are drivers of the same wattage interchangeable?'],["我们核对驱动器的输出、调光方式、温度范围和灯具适配，再确认更换配件是否合适。","We check the driver’s output, dimming method, temperature rating and compatibility with the fitting before specifying a replacement."]]
  ],
  related:['uneven-hvac-zones','commercial-water-ingress']
 },
 {
  slug:'recurring-drain-blockages',category:'plumbing',image:noteArt('drain-run'),colour:'pink',
  title:['排水堵塞复发：\n沉积与管线条件','Recurring drain blockages:\nDeposits and pipe condition'],
  summary:['通水恢复只是第一个结果。我们追踪复发点位、用水负荷和管内状况，决定清理、防再积或管线修复的范围。','Restored flow is the first result. We trace where blockages recur, what the line carries and what the pipe looks like before choosing cleaning, source control or repair.'],
  keywords:[['管内影像','Drain CCTV'],['沉积位置','Deposit location'],['商业预处理','Trade waste pretreatment']],
  mechanism:[
   ["餐饮排水的管壁沉积不一定像一层冷却后凝固的油。对污水管的研究发现，某些硬质沉积物的形成涉及油脂中的脂肪酸和钙，也可能夹杂固体。现场看见硬结只能提供线索。我们结合上游来料、预处理维护状况和回堵历史，区分反复沉积与管段损坏。","Build-up in a food premises drain is not always just a layer of cooled cooking oil. Sewer research has found that some hardened deposits involve fatty acids and calcium and can incorporate solids. A hard deposit on camera is only a clue. We look at upstream inputs, pretreatment servicing and the history of blockages before deciding whether deposits or pipe damage are driving the recurrence."],
   ["油脂沉积、管节错口和局部低点都可能在同一位置反复积料。我们把清通前后的管内影像放在一起核对，因为下游受阻也会让上游积水。清通后，我们复查残余积水、接口和管壁，并将疑点标到现场平面上，便于区分再次疏通和局部管线维修。","Grease deposits, a displaced joint and a low point can all collect material at the same point. We compare CCTV footage before and after clearing, since a downstream restriction can also hold water upstream. We check any remaining water, the joints and the pipe wall, then mark the location on site so we can distinguish further clearing from local pipe repairs."]
  ],
  evidence:[
   [['同一用水高峰回涌','Backs up at the same peak period'],['负荷与支管能力不匹配','Load and branch capacity mismatch'],['我们记录关联器具、用水时段与上游预处理。','We log connected fixtures, peak periods and upstream pretreatment.']],
   [['反复在同距离清出沉积','Deposits recur at the same distance'],['低点、错口或局部沉积','Sag, displaced joint or local deposit'],['我们复核清理后影像和管段定位。','We compare post-cleaning footage and positively locate the section.']],
   [['邻近器具也有回涌','Nearby fixtures back up too'],['共同下游管段受限','Shared downstream restriction'],['我们核对接入走向与公共管段边界。','We confirm the connection layout and the shared section.']]
  ],
  methods:[
   [['清理与控制来料','Clean and reduce inputs'],['当证据指向沉积且管道状况允许时，我们安排合适的排水专业人员清理。涉及餐饮场所时，我们也核对当地供水机构的商业废水排放要求。','Where deposits are the issue and the pipe can tolerate cleaning, we arrange a suitable plumbing contractor. At food premises, we check the local water authority’s trade waste requirements at the same time.']],
   [['评估局部修复','Assess a targeted pipe repair'],['在确认持续低点、错口或坏段后，再比较局部修复与更换，考虑停业影响与进入条件。','After confirming a persistent sag, displaced joint or damaged section, we compare targeted repair and replacement against access and downtime.']]
  ],
  judgement:{
   heading:["通水恢复后，哪些证据才支持局部修管","What justifies a targeted repair after flow returns"],
   body:[
    ["我们会把首次回涌的器具、共用支管和复发点位放在排水示意图上。清理后如果管线状况可以确认，而问题随负荷和排放物变化，我们会先核对源头管理及当地水务机构的要求。如果同一位置仍有偏移、持续积水或结构损伤，我们会定位问题并评估修管范围。","We mark the first fixture to surcharge, the shared branches and the repeat location on a drain sketch. If we can inspect the pipe after cleaning and the symptoms vary with load or what enters the drain, we check source control and the local water authority’s trade waste requirements first. If a displaced joint, persistent water or damage remains at the same position after clearing, we locate it and assess the repair scope."]
   ]
  },
  verification:[
   ["我们保留同一方向的清理前后影像，记录起点、距离、检查不到的部位、上游器具和复测负荷。我们分别写明流量是否恢复、可见管段状态以及仍可能导致复发的条件，便于物业判断何时复查。","We keep before-and-after footage in the same direction, with the starting point, distances, inaccessible sections, upstream fixtures and recheck load. Distinguish restored flow from the condition of the pipe you could see and the factors that could cause another blockage."]
  ],
  faq:[
   [['管道积水一定说明没坡度吗？','Does standing water prove the drain has no fall?'],['下游受阻也会造成积水。我们对照积水位置和复检结果，判断是坡度问题还是下游受阻。','A downstream restriction can also hold water in the pipe. We compare where it pools with the results of a repeat inspection to distinguish a fall problem from a restriction.']],
   [['清通后还要检查吗？','Is inspection useful after clearing?'],["反复堵塞时，我们会在清通后复查先前被沉积遮住的管段，确认是否还有油垢、接口错位或局部管线缺陷。","For a recurring blockage, we recheck the sections the deposits covered before clearing. This helps us identify residual grease, displaced joints or local pipe defects."]]
  ],
  related:['commercial-water-ingress','recurring-faults-maintenance']
 },
 {
  slug:'commercial-water-ingress',category:'urgent',image:noteArt('wet-floor'),colour:'lime',
  verificationService:{
   slug:'roofing-waterproofing',
   prompt:['雨水来自屋面时','For roof-related rain entry'],
   anchor:['屋面漏水维修','Roof leak repairs']
  },
  title:['商业场所进水：\n临时控制与恢复边界','Water ingress at commercial premises:\nContainment and recovery'],
  summary:['我们先区分人员风险、进水来源和受影响范围，再将临时控制、专业检查与恢复营业分开记录。','We separate risks to people, the water source and the affected area, then record containment, specialist checks and reopening as distinct stages.'],
  keywords:[['进水范围','Affected extent'],['电气检查','Electrical clearance'],['重新开放','Reopening']],
  mechanism:[
   ["水在墙脚和地板上出现后，可能继续通过内衬板、踢脚线后方、地材接缝或墙腔扩散。材料吸湿方式和干燥条件各异，最先干燥的表面通常不是情形最严重的位置。我们根据入水点、水位线、相邻空间和构造连接逐段划分影响区。","Once water reaches wall bases and flooring, it can spread behind skirtings and linings, through flooring joints or into cavities. Materials absorb and release moisture differently, and the first surface to dry may be far from the most affected area. We use the entry location, water marks, neighbouring spaces and how they connect to map the affected area."],
   ["我们先查明是否仍在进水、水是否可能受污染，以及是否接触了电气设备。如果电气设备可能受影响或状态不明，我们会协调限制进入，并安排持牌电工评估。受影响区域经电气安全确认后，我们再安排抽水、通风或更换饰面。","We check whether water is still coming in, whether it may be contaminated and whether it has reached electrical equipment. If electrics may be affected or their condition is unclear, we coordinate restrictions on access and arrange an assessment by a licensed electrician. In the affected area, we confirm electrical safety before arranging water extraction, ventilation or replacement of finishes."]
  ],
  evidence:[
   [['雨后外墙与门槛一带进水','Water at perimeter after rain'],['雨水进入或外部排水受限','Rain entry or restricted stormwater drainage'],['关联天气、开始时刻与外部水位。','We compare weather, onset and outside water levels.']],
   [['排水口先回涌','Water rises from a drain first'],['排水倒灌或下游受限','Backflow or downstream restriction'],['我们记录最先出现的器具及共同支管。','We record the first affected fixtures and shared branches.']],
   [['湿区接近插座或设备','Water near outlets or equipment'],['电气风险','Electrical hazard'],['我们协调隔离受影响区域，并安排持牌电工确认安全后，再按确认结果安排进入或恢复供电。','We keep people clear and obtain licensed electrical clearance before entry or re-energisation.']]
  ],
  methods:[
   [['临时控制受影响区域','Contain the affected area'],['清晰划分通行与受影响区域，安排专业人员控制来源，防止污水或积水扩散。','We separate traffic from affected areas, arrange appropriate source control and avoid spreading standing or contaminated water.']],
   [['分区复查后恢复','Verify by zone before reopening'],['我们确认来源已处理，再按材料、污染程度、电气状态安排干燥、清理或拆换。','We confirm source control, then specify drying, cleaning or removal by material, contamination and electrical condition.']]
  ],
  judgement:{
   heading:["划分恢复范围时，不只看地面的水线","Why the reopening boundary extends beyond the waterline"],
   body:[
    ["如果水可能沿低处进入隔壁，或进入封闭墙腔，我们会把该区域列为待复核，即使表面没有明显水痕。我们比较同材质的受影响点和未受影响点有助于解释读数，但仍需结合基层、仪器和材料状况。对疑似污水或其他污染，另行安排专业评估。","If water may have tracked into the next room or a closed cavity, we mark that area for further checking even if the finish looks dry. Readings from affected and unaffected areas of the same material help put a measurement in context, alongside the substrate and instrument used. We arrange a separate specialist assessment for suspected sewage or other contamination."],
    ["我们分开记录恢复通行、设备复电和饰面恢复的条件。各区通行经确认后，我们仍会按区域安排电气安全检查和基层复核，再分别安排复电及饰面恢复。","We record the conditions for reopening to pedestrians, restoring power and reinstating finishes separately. Even where access has been cleared, we arrange electrical and substrate checks by area before coordinating either reinstatement."]
   ]
  },
  verification:[
   ["交接按区域列明来源处理状态、进入限制、专业复核、材料读数及记录时间。再次开放前确认通行面与相关设备已获适用的安全确认。仍有隐藏湿区或待复验事项的区域，注明负责人和下一步。","At handover, we record source control, access restrictions, specialist checks and material readings with their times for each zone. We confirm the applicable clearances for walking surfaces and equipment before reopening. Where concealed moisture or another item needs checking, we record the next step and who will handle it."]
  ],
  faq:[
   [['表面干了就可以开放吗？','Can we reopen when the surface is dry?'],["我们核查隐蔽湿区、污染和地面通行状况，安排相应的电气安全检查，并把可恢复使用的区域、仍需保护的区域和后续修复工作分开记录。","We check for concealed moisture and contamination, assess walking surfaces and arrange the electrical safety checks. We record which areas can reopen, which still need protection and what reinstatement remains."]],
   [['进水是否都按同一方法清理？','Is clean-up the same for every water source?'],['遇到污水或进水来源不明时，我们安排专项评估，并按确认的污染情况安排清理。','For sewage or water from an unknown source, we arrange a specialist assessment and plan the clean-up based on the contamination findings.']]
  ],
  related:['recurring-drain-blockages','resilient-floor-moisture'],secondary:'cleaning-waste-hygiene'
 },
 ...require('./technical-notes-practice.cjs')
];

// Publication timestamps come from the first successful production deployment containing each series.
for (const article of articles) Object.assign(article, {
 publishedOn: '2026-11-20', publishedAt: '2026-11-20T01:51:21Z'
});
const secondSeries = require('./technical-notes-series-two.cjs');
for (const article of secondSeries) Object.assign(article, {
 publishedOn: '2026-11-20', publishedAt: '2026-11-20T05:01:19Z'
});
articles.push(...secondSeries);
const commercialGuides = require('./commercial-maintenance-articles.json');
for (const article of commercialGuides) article.publishedAt = '2026-11-21T07:45:31Z';
articles.push(...commercialGuides);
const serviceArticles = [...articles];
const homepageManuals = require('./home-technical-notes.cjs');
// These URLs already carried published articles before the field-manual rewrite.
for (const article of homepageManuals) article.publishedAt = '2026-11-13T07:31:58Z';
articles.push(...homepageManuals);

for (const article of articles) {
 const primary = article.primary || categories[article.category][2];
 article.primary = primary;
 article.route = '/insights/' + article.slug + '/';
 if (!serviceSlugs.includes(primary) || (article.secondary && !serviceSlugs.includes(article.secondary))) {
  throw new Error('Unknown service on ' + article.slug);
 }
}
module.exports = {articles, libraryArticles: articles, serviceArticles, categories, serviceArt};
