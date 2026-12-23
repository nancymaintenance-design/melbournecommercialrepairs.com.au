/* Service scopes in control order. Each row is a Chinese/English copy pair. */
module.exports = {
  materials: {
    '局部修补': [
      ['接缝边掉角、地坪局部开裂或墙面撞损时，我们先圈定受损部位。', 'When a joint edge chips or a floor or wall is damaged, we mark out the affected area first.'],
      ['检查裂缝边缘、现有饰面是否粘牢，以及周边基层能否承接修补。', 'We check the crack edges, the bond of the surrounding finish and the condition of the substrate.'],
      ['报价标出修补边界、基层处理和饰面收口，交接时核对修补区域及通行恢复条件。', 'The quote identifies the patch limits, substrate preparation and finish transitions. At handover we check the repair area and conditions for reopening.'],
    ],
    '部件更换': [
      ['门扇蹭框、闭门后锁舌对不上，或墙板破损影响使用时，我们定位失效部件。', 'If a door rubs, a latch misses its strike or a damaged panel affects use, we identify the failed part.'],
      ['检查门框、固定面和相邻五金，核对新部件的尺寸、安装位置与现有接口。', 'We inspect the frame, mounting surface and adjoining hardware, then check replacement dimensions, fixing points and compatibility.'],
      ['列明更换件和保留件。门类维修完成后核对开关、闭合与锁舌啮合。', 'We itemise the parts to replace and retain. For door repairs we check swing, closure and latch engagement after the work.'],
    ],
    '分区更新': [
      ['办公室、店铺或公共区需要边运营边维修时，我们先确定必须保持开放的出入口和通道。', 'When an office, shop or common area must remain in use during works, we identify the entrances and routes that need to stay open.'],
      ['核对施工点、搬运路线、可进场时段，以及堆放与隔离所需空间。', 'We check the work locations, delivery routes, access windows and space for staging and separation.'],
      ['按区列出施工范围、临时通行安排和恢复顺序。每个工作区按约定状态交回。', 'We set out the work, temporary access and reopening sequence by zone, then return each zone in the agreed condition.'],
    ],
  },
  roof: {
    '屋面与固定点': [
      ['我们把室内水迹与上方屋面位置对照，重点记录水迹出现的时段和分布。', 'We map indoor water marks against the roof above and record when and where the marks appear.'],
      ['沿可能的水路检查屋板搭接、紧固件及垫片，以及附近板面变形或开口。', 'We trace likely water paths and inspect sheet laps, fasteners and washers, and nearby distortion or openings.'],
      ['标明要处理的固定点和搭接段，列出要保留的屋板及完工复查位置。', 'We mark the fixings and laps in scope, identify sheets to retain and record what to recheck at completion.'],
    ],
    '穿屋面与泛水': [
      ['设备底座、管道穿屋面或女儿墙附近出现水迹时，我们把室内位置和屋面节点对应起来。', 'When staining appears near equipment bases, pipe penetrations or parapets, we match the indoor marks to the roof details above.'],
      ['检查泛水搭接和端部收口、穿管周边密封，以及雨水经过节点时的流向。', 'We check flashing laps and terminations, seals around penetrations and the path rainwater takes past the junction.'],
      ['按节点写明要修的收口、保留的构件，以及与相邻屋面连接的范围。', 'We specify the edges to repair, components to retain and tie-ins to the adjacent roof for each junction.'],
    ],
    '排水槽与落水管': [
      ['雨中从天沟边溢流、落水管底部返水或雨后局部积水时，我们分别记录最早出现的位置。', 'When gutters overflow, water backs up at a downpipe base or ponding remains after rain, we record where each symptom first appears.'],
      ['沿天沟、出水口到落水管连接追查水路，再与地面雨水口的返水迹象对照。', 'We trace the path from gutter to outlet and downpipe connection, then compare it with signs of backup at ground-level inlets.'],
      ['把屋面的清理或修补与下游雨水管检查分项写清，并标出交接时复查的出水点。', 'We itemise roof-side clearing or repairs and downstream drain checks, and mark the outlets to recheck at handover.'],
    ],
    '防水层与基层': [
      ['平屋面或平台反复积水，或转角附近出现水迹时，我们核对积水范围与室内受影响位置。', 'When a flat roof or deck repeatedly ponds or staining appears near a corner, we map ponding against the affected indoor area.'],
      ['检查防水层起鼓、开裂、搭接、上翻收口，以及可检查部位的基层状态。', 'We check for blisters and splits, inspect laps and upstands, and assess the substrate where it can be examined.'],
      ['明确局部处理边界、基层处理和接入现有防水层的位置，逐项记录完工复查点。', 'We define patch limits, substrate preparation and tie-ins to the existing membrane, and record each completion check.'],
    ],
  },
  lighting: {
    '办公与接待': [
      ['工位照度不均、屏幕反光或接待台有暗区时，我们按实际使用位置记录问题。', 'We record uneven light, screen reflections and dark areas at the workstations and reception desks where they affect use.'],
      ['对照灯具位置、工位布置、控制分组和自然采光，确定受影响的照明区。', 'We compare fixture positions, desk layouts, lighting controls and daylight to identify the affected zones.'],
      ['按区写清灯具调整或更换范围、作业时段及完工后的分区控制检查。', 'We list fixture adjustments or replacements by zone, work windows and the controls to check after completion.'],
    ],
    '通道与公共区域': [
      ['通道转角、入口或门厅有暗段时，我们按行人实际经过的路线记录位置。', 'We map dark spots at corridor turns, entrances and lobbies along the routes people actually use.'],
      ['检查灯具分布、分区控制与感应覆盖，对照通行时段核对暗段在哪里出现。', 'We check fixture layout, control zones and sensor coverage against when the route is used.'],
      ['列明要处理的路段和控制范围，并安排施工期间的通行与完工复查。', 'We list the route sections and controls in scope, then plan access during work and the final checks.'],
    ],
    '仓储与作业区': [
      ['货架改位后通道变暗，或装卸作业点被货架投影遮挡时，我们标出受影响的巷道和工位。', 'If a rack move darkens an aisle or creates shadows at a loading point, we identify the affected aisles and work positions.'],
      ['核对安装高度、货架遮挡、灯具位置及作业面，并确认高处进场路线。', 'We check mounting heights, obstructions from racking, fixture positions and work surfaces, and confirm access at height.'],
      ['按巷道或工作区安排施工，写明哪些灯具纳入范围、车辆如何绕行以及复查点。', 'We stage work by aisle or work zone and specify the fixtures in scope, vehicle diversions and completion checks.'],
    ],
  },
  hvac: {
    '设备与气流': [
      ['同一区域冷热不均或出风量偏弱时，我们记录涉及哪些房间和使用时段。', 'When rooms feel uneven in temperature or have weak airflow, we record the affected spaces and operating times.'],
      ['检查设备运行、过滤、风机及送回风路径，并对照各区域的实际用途。', 'We check unit operation, filters, fans and supply and return air paths against how each area is used.'],
      ['区分清洁、调整与部件维修的范围，交接时按已处理的设备和区域复查。', 'We separate cleaning, adjustment and component repairs in the scope, then recheck the units and zones worked on.'],
    ],
    '排水与连接': [
      ['设备下方滴水或邻近天花出现水迹时，我们记录出水位置及设备运行时段。', 'For drips below a unit or stains in nearby ceilings, we record where water appears and when the unit runs.'],
      ['沿接水盘、冷凝水管、接头和排放点检查，核对周边饰面的受水情况。', 'We trace the drain pan, condensate line, joints and discharge point and check water marks on nearby finishes.'],
      ['列明要处理的排水段或连接点、相邻饰面范围，以及运行复查时观察的排放点。', 'We identify the drain sections or joints in scope, adjoining finishes and the discharge point to observe during the operating check.'],
    ],
    '控制与使用': [
      ['部分房间在营业时段没有空调，或设备在场地关闭后仍运行时，我们核对实际用房时间。', 'If rooms lack conditioning during business hours or units run after closing, we check when each space is actually occupied.'],
      ['检查区域对应的控制器、定时和当前设置，把操作时段问题与设备运行问题分开记录。', 'We check controllers, schedules and current settings by zone, and record scheduling and equipment issues separately.'],
      ['交接时写明调整过的时段和区域、保留设置，以及现场负责人员需要知道的操作变化。', 'At handover we record changed hours and zones, settings retained and operating changes the site team needs to know.'],
    ],
  },
  security: {
    '消防相关设备': [
      ['物业有设备故障记录，或现场发现部件受损时，我们先把问题对应到设备编号和位置。', 'For recorded faults or visible damage, we match the issue to the equipment identifier and location.'],
      ['核对现场外观、物业故障记录和所涉及的设备，明确需纳入消防专业检查的项目。', 'We compare visible condition with the property fault records and identify the items that need specialist fire-system assessment.'],
      ['交接列清已核对的设备、需要安排的后续处理及物业指定的联络交接点。', 'We hand over the equipment list, follow-up work to arrange and the property’s nominated contact for coordination.'],
    ],
    '安防与对讲': [
      ['对讲有画面但声音断续、门口呼叫接收不到，或摄像画面偏离入口时，我们逐点记录表现。', 'We log issues by device, such as intermittent intercom audio, missed calls or a camera view that misses the entrance.'],
      ['检查设备固定、接线连接及呼叫或画面表现，对照物业实际需要覆盖的点位。', 'We check mountings, connections and call or image performance against the coverage the property requires.'],
      ['列出处理过的设备及位置，交接时和物业逐点核对影响到的呼叫、音频或画面。', 'We list the devices and locations worked on, then review the affected call, audio or video functions with the property team.'],
    ],
    '门禁与通行': [
      ['刷卡有反应但门打不开，或门扇关闭后锁不上时，我们分别记录读卡、开门和闭合的表现。', 'If a reader responds but the door stays locked, or a door fails to latch, we log reader response, release and closure separately.'],
      ['检查门扇、五金与锁扣位置，再结合物业提供的权限记录核对门禁功能。', 'We inspect the door, hardware and strike position and use the property’s permissions records to check access behaviour.'],
      ['修后按约定核对授权通行和闭合，标出已处理门号，交代施工期间的出入口安排。', 'After work we check agreed authorised access and closure, identify the doors worked on and confirm access arrangements during works.'],
    ],
  },
  landscape: {
    '场地外观': [
      ['草坪或绿篱伸到步道、入口视线受遮挡，或花坛边界散乱时，我们按区域标出需整理部位。', 'We mark where lawn or hedges encroach on paths, entry sightlines are obscured or garden bed edges need tidying.'],
      ['检查植物范围、铺装边缘和出入口人流，确认修剪边界与清理路线。', 'We check planting limits, paved edges and pedestrian traffic to define trimming limits and the cleanup route.'],
      ['按草坪、绿篱、花坛和铺装边缘列出本次范围，并清点需恢复通行的点位。', 'We list the lawns, hedges, beds and paved edges in scope and check which access points need to be clear on completion.'],
    ],
    '灌溉表现': [
      ['一片草地干、旁边却积水，或洒水时水落到步道上，我们按灌溉分区定位问题。', 'We locate dry patches, nearby pooling or spray landing on paths by irrigation zone.'],
      ['查看喷头覆盖、滴灌连接和可见漏点，并核对积水与定时启动是否对应。', 'We check spray coverage, drip connections and visible leaks, and compare ponding with the programmed run times.'],
      ['标出要调整的分区和要处理的连接点，复查处理后覆盖及步道边的出水表现。', 'We identify zones to adjust and connections to repair, then recheck coverage and spray at path edges.'],
    ],
    '周期维护': [
      ['入口边缘、停车位周边和高人流步道往往有不同的生长和落叶情况，我们分区记录。', 'We record growth and leaf build-up by zone around entrances, parking bays and busy paths.'],
      ['根据季节变化、场地开放时段和绿化边界，核对哪些工作需定期做、哪些需单独安排。', 'We check seasonal conditions, opening hours and planting edges to set routine tasks and work that needs a separate visit.'],
      ['按区域交付维护项目与进场时段，记录当次处理位置和下次要复查的部位。', 'We set out tasks and access windows by zone, recording work completed and what to recheck next time.'],
    ],
  },
  wayfinding: {
    '外立面品牌': [
      ['招牌褪色、老标识更换后留下旧孔，或主标识被雨篷挡住时，我们从街道和入口核对可见位置。', 'For faded signs, old fixing holes or signs hidden by awnings, we check visibility from both the street and the entrance.'],
      ['核对安装面、现有固定点、字面尺寸与观看角度，带照明的标识另记录供电位置。', 'We check the mounting surface, existing fixings, sign dimensions and viewing angles, and record the power location for illuminated signs.'],
      ['列明要拆、保留和安装的标识，确认固定范围和完工后需要复看的街道视角。', 'We itemise signs to remove, retain and install, then identify the fixing scope and street views to recheck at handover.'],
    ],
    '入口识别': [
      ['顾客走到员工入口，或门牌和营业信息要贴近才能看清时，我们从访客的到达路线核对标识。', 'When visitors reach a staff entrance by mistake or must get close to read a door sign or trading hours, we follow their approach route.'],
      ['核对主入口、门牌、楼层索引和玻璃贴的位置，找出现场信息重复或缺失的点。', 'We check the main entrance, door numbers, directories and window graphics for duplicated or missing information.'],
      ['把入口名称、标识文案与位置逐项对照，交接时从实际到达方向复看。', 'We match entrance names, sign wording and positions, then check them from the actual approach at handover.'],
    ],
    '场地导向': [
      ['访客在停车场出口、走廊分岔或楼层转换处找不到下一步方向时，我们走完整条路线。', 'When visitors lose direction at a car park exit, corridor junction or floor change, we walk the full route.'],
      ['记录每个需要作出方向选择的点，并核对目的地名称和箭头是否与实际路线一致。', 'We record points where visitors must choose a direction and check that destination names and arrows match the route.'],
      ['按路径列出标识位置、方向与文字，完成后从起点到目的地逐段复核。', 'We list sign positions, arrows and wording along the route and recheck each leg from the start to the destination.'],
    ],
  },
  facade: {
    '玻璃与窗框': [
      ['玻璃表面水印、窗框边积灰或密封边有痕迹时，我们先定位受影响的窗格和边框。', 'We mark affected panes and frames where water marks, edge build-up or residue around seals is visible.'],
      ['检查玻璃、框体饰面和密封边状态，对照污迹位于外表面还是玻璃内部。', 'We check the glass, frame finish and seals and note whether the marks are on the surface or within the glazing.'],
      ['列明可以清洁的表面和需单独查验的窗格，交接时按约定区域核对清洁结果。', 'We list cleanable surfaces and panes requiring separate assessment, then review the agreed cleaning areas at handover.'],
    ],
    '金属与涂层饰面': [
      ['金属板水流痕、接缝积灰或涂层粉化时，我们按板面和流痕起点记录。', 'We record runoff marks, dirt at joints and chalking by panel, including where the streaks begin.'],
      ['核查涂层和相邻配件的状态，在小范围试清洁并查看饰面的变化。', 'We inspect the coating and adjoining fittings, then trial the method on a small area and check the finish.'],
      ['以样区效果定清洁范围，另列涂层破损或接缝问题，交接时对照样区核对。', 'We set cleaning scope against the trial area, list coating damage or joint issues separately and compare the completed work with the trial.'],
    ],
    '砖石与外墙表面': [
      ['砖墙反复出现白色沉积、石面有局部深色斑时，我们记录污迹分布及邻近排水或接缝。', 'For recurring white deposits on brick or dark patches on stone, we map the staining and record nearby drainage and joints.'],
      ['检查砖石和灰缝状态，在样区核对清洁效果及表面反应。', 'We check the masonry and mortar condition and use a trial area to assess cleaning results and how the surface responds.'],
      ['将清洁范围与松散灰缝、损坏表面等另需维修的位置分列，交接时逐区核对。', 'We list cleaning separately from repair locations such as loose joints or damaged surfaces, then review the work zone by zone.'],
    ],
  },
  matrix: {
    '公共区域': [
      ['门厅、走廊和电梯口的脚印、砂粒以及边角积灰，按人流集中位置记录。', 'We map footprints, tracked grit and edge build-up in lobbies, corridors and lift approaches by traffic level.'],
      ['核对铺面材质、入口地垫、触摸面与运营时段，确定每区的清洁方式及通行安排。', 'We check floor finishes, entry mats, touchpoints and trading hours to define cleaning methods and access by zone.'],
      ['列明地面、接触面与积灰边角的处理范围，完工后复查入口和交界处。', 'We list the floors, touchpoints and dusty edges in scope, then recheck entrances and transitions at completion.'],
    ],
    '办公区域': [
      ['工位通道、会议室地毯和茶水区有不同的污渍和积尘，我们按区域和表面记录。', 'We log dust and stains by surface in desk aisles, carpeted meeting rooms and staff kitchenettes.'],
      ['核对地毯与硬地面、共享接触面和工位限制，记录要处理的局部污渍。', 'We check carpets, hard floors, shared touchpoints and workstation access limits, recording stains that need local treatment.'],
      ['把常规清洁与局部去渍分项列出，明确进场时段及需要保留原样的办公物品。', 'We itemise routine cleaning and local stain treatment, and record access windows and office items to leave in place.'],
    ],
    '卫生间': [
      ['按洁具、触摸面、湿区地面和边角记录水垢、皂垢或持续出现的污迹。', 'We record scale, soap residue and recurring marks by fixture, touchpoint, wet floor area and edge.'],
      ['核对洁具、隔断及地面材质，标出清洁重点和持续渗水等需物业跟进的位置。', 'We check fixture, partition and floor materials, and flag cleaning priorities and issues such as recurring seepage for property follow-up.'],
      ['按区域列出清洁内容、通行安排及清洁完成后要复查的接触面和地面。', 'We list cleaning tasks, access arrangements and the touchpoints and floors to recheck by area.'],
    ],
    '垃圾收集点': [
      ['垃圾桶周边有渗漏污迹、墙脚积污或收集路线留下残渣时，我们记录涉及的范围。', 'We identify the areas affected by bin leaks, build-up at wall edges or residue along collection routes.'],
      ['核对桶位、墙脚、排水口和搬运路线，并与物业的收集时段对照。', 'We check bin positions, wall edges, drain inlets and handling routes against the property’s collection schedule.'],
      ['列清桶位和周边地面的处理范围、通道清理及复位要求，并记录需物业跟进的损坏。', 'We specify bin bay and floor cleaning, route clearance and bin repositioning, and record damage for property follow-up.'],
    ],
  },
  parking: {
    '地面与标线': [
      ['车位线磨损、车道局部破损或坡道转接处出现坑边时，我们分别标记位置。', 'We mark worn bay lines, local pavement damage and broken edges at ramp transitions separately.'],
      ['检查破损边界、原有线位与车流方向，核对行人线路和施工隔离范围。', 'We check damage boundaries, existing markings and traffic direction, then confirm pedestrian routes and the separation needed for work.'],
      ['分别列出局部修补和重画标线的位置，按车道或车位注明封闭和恢复次序。', 'We list patching and repainting locations separately and set out closures and reopening by lane or bay.'],
    ],
    '室外设施': [
      ['挡车器移位、护柱松动或底座出现破损时，我们按位置和编号登记。', 'We log displaced wheel stops, loose bollards and damaged bases by position and identifier.'],
      ['检查设施本体、固定点和下方铺面，核对现有位置与车辆及行人路线。', 'We inspect each fixture, its fixings and the supporting surface, and check its position against vehicle and pedestrian routes.'],
      ['明确哪些设施修复、哪些更换及底座处理范围，交接时逐点复核位置和固定情况。', 'We identify repairs, replacements and base work, then recheck position and fixings at each work point.'],
    ],
    '排水与边界': [
      ['雨后积水横穿步行线，或路缘附近反复积水时，我们记录积水起点及退水情况。', 'When ponding crosses a walkway or recurs at a kerb, we record where it starts and how it drains away.'],
      ['沿坡向检查地面、雨水口、格栅周边及路缘交接，记录堵塞和破损位置。', 'We follow the fall across surfaces, inlets, grate edges and kerb junctions, recording blockages and damage.'],
      ['区分清理、格栅周边局部修补和进一步排水检查，交接时核对处理位置与通行。', 'We list clearing, local repairs around grates and further drainage inspection separately, then check the work points and access at handover.'],
    ],
  },
  stages: {
    '现状': [
      ['开工前按房间记录现有隔断、地面、设备和要保留的部件。', 'Before work starts, we record partitions, flooring, equipment and items to retain by room.'],
      ['将现场状况与约定的交还范围对照，核对保留区、保护边界和可用通道。', 'We compare existing conditions with agreed handback scope and confirm retained areas, protection limits and available access.'],
      ['形成分区清单和开工前记录，注明保留件及拆除边界。', 'We prepare a zone-by-zone record of pre-work conditions, retained items and removal limits.'],
    ],
    '施工': [
      ['分区施工时，我们按工作面核对当前拆除、修补与保留区的交界。', 'During staged work, we check removal, repairs and interfaces with retained areas at each work front.'],
      ['核对现场隔离、搬运路线和各工种的进场顺序，检查拆除后露出的接合和基层。', 'We check separation, transport routes and trade sequencing, then inspect junctions and substrate exposed by removal.'],
      ['记录拆除或修补位置、发现的交接问题及各区进入下一阶段的条件。', 'We record removal and repair points, interface issues and what each zone needs before the next stage.'],
    ],
    '恢复': [
      ['复原按约定交还范围核对，包括旧固定点修补、地面收边和保留饰面之间的接合。', 'We check reinstatement against agreed handback scope, including old fixing points, floor transitions and junctions with retained finishes.'],
      ['逐区查看基层修补、饰面衔接及仍保留部件的使用情况。', 'We check substrate repairs, finish transitions and operation of retained components zone by zone.'],
      ['按房间或区域核对已完成项目，记录恢复通行或交还前需处理的事项。', 'We review completed items by room or zone and log anything due before access is restored or the premises are handed back.'],
    ],
  },
};
