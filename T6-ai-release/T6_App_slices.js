// T6: Integrate an AI-powered feature, perform testing and prepare a production release build
// Exact lines extracted from App_3.js (113 lines)

/* L0223 */   const [taskTitle, setTaskTitle] = useState('');
/* L0224 */   const [taskDate, setTaskDate] = useState('');
/* L0225 */   const [taskPriority, setTaskPriority] = useState('Medium');
/* L0226 */ 
/* L0227 */   const [editingTaskId, setEditingTaskId] = useState(null);
/* L0228 */   const [showTaskForm, setShowTaskForm] = useState(false);
/* L0229 */ 
/* L0230 */   // ADMIN TASK ASSIGNMENT
/* L0231 */ 
/* L1174 */     (sum, course) => sum + course.lessons.length,
/* L1175 */     0
/* L1176 */   );
/* L1177 */ 
/* L1178 */   const completedLessonCount = Object.values(
/* L1179 */     completedLessons
/* L1180 */   ).filter(Boolean).length;
/* L1181 */ 
/* L1182 */   const learningPercentage = totalLessons
/* L1183 */     ? Math.round(completedLessonCount / totalLessons * 100)
/* L1184 */     : 0;
/* L1185 */ 
/* L1186 */   const attendancePercentage = attendance.length
/* L1187 */     ? Math.round(
/* L1188 */         attendance.filter(a => a.status === 'Present').length /
/* L1189 */         attendance.length * 100
/* L1190 */       )
/* L1191 */     : 0;
/* L1192 */ 
/* L1193 */   const todayMarked = attendance.some(
/* L1194 */     item => dateToInputValue(item.date) === todayString()
/* L1195 */   );
/* L1196 */ 
/* L1197 */   // ========================================
/* L1198 */   // ADMIN CALCULATIONS
/* L1199 */   // ========================================
/* L1200 */ 
/* L1201 */   const adminCompletedTasks = allTasks.filter(
/* L1202 */     task => task.completed
/* L1203 */   ).length;
/* L1204 */ 
/* L1205 */   const adminPendingTasks = allTasks.length - adminCompletedTasks;
/* L1206 */ 
/* L1207 */   const adminStudentCount = allInterns.filter(
/* L1208 */     intern => intern.role !== 'admin'
/* L1209 */   ).length;
/* L1210 */ 
/* L1211 */   const adminInterns = allInterns.filter(
/* L1212 */     intern => intern.role !== 'admin'
/* L1213 */   );
/* L1214 */ 
/* L1215 */   const getInternName = (userId) => {
/* L1216 */     const intern = allInterns.find(
/* L1217 */       item => item.uid === userId || item.id === userId
/* L1218 */     );
/* L1219 */ 
/* L1220 */     return intern?.name || 'Unknown Intern';
/* L1221 */   };
/* L1222 */ 
/* L1223 */   const getInternEmail = (userId) => {
/* L1224 */     const intern = allInterns.find(
/* L1225 */       item => item.uid === userId || item.id === userId
/* L1226 */     );
/* L1227 */ 
/* L1228 */     return intern?.email || 'Email unavailable';
/* L1229 */   };
/* L1230 */ 
/* L1231 */   // ========================================
/* L1232 */   // COMMON COMPONENTS
/* L1233 */   // ========================================
/* L1234 */ 
/* L1235 */     const Header = () => (
/* L1236 */     <>
/* L1237 */       {(!isOnline || pendingSyncCount > 0) && (
/* L1238 */         <View
/* L1239 */           style={{
/* L1240 */             backgroundColor: !isOnline ? '#7C2D12' : '#1E3A8A',
/* L1241 */             paddingVertical: 6,
/* L1242 */             paddingHorizontal: 14,
/* L1243 */             alignItems: 'center',
/* L1244 */           }}
/* L1245 */         >
/* L1246 */           <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: 'bold' }}>
/* L1247 */             {!isOnline
/* L1248 */               ? `OFFLINE MODE • ${pendingSyncCount} change(s) queued to sync`
/* L1249 */               : `SYNCING ${pendingSyncCount} offline change(s)...`}
/* L1250 */           </Text>
/* L1251 */         </View>
/* L1252 */       )}
/* L1253 */       <View style={styles.header}>
/* L1254 */         <View>
/* L1255 */           <Text style={styles.headerBrand}>MEGTHIRAN</Text>
/* L1256 */           <Text style={styles.headerSub}>INTERN COMPANION</Text>
/* L1257 */         </View>
/* L1258 */ 
/* L1259 */         <TouchableOpacity
/* L1260 */           style={styles.avatar}
/* L1261 */           onPress={() => {
/* L1262 */             if (studentProfile?.role === 'admin') {
/* L1263 */               setAdminTab('Profile');
/* L1264 */             } else {
/* L1265 */               setSelectedCourse(null);
/* L1266 */               setTab('Profile');
/* L1267 */             }
/* L1268 */           }}
/* L1269 */         >
/* L1270 */           <Text style={styles.avatarText}>
/* L1271 */             {studentName.charAt(0).toUpperCase()}
/* L1272 */           </Text>
/* L1273 */         </TouchableOpacity>
/* L1274 */       </View>
/* L1275 */     </>
/* L1276 */   );
/* L1277 */ 
