// import { useMemo, useState } from 'react'
// import { sidebarItems } from '../data/sidebarItems'

// export default function Sidebar({ activeKey, onSelect }) {
//   const [openGroups, setOpenGroups] = useState([])
//   const [activeChildKey, setActiveChildKey] = useState(null)

//   const items = useMemo(() => sidebarItems, [])

//   const toggleGroup = (key) => {
//     setOpenGroups((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]))
//   }

//   const handleSelectChild = (parentKey, childLabel) => {
//     setActiveChildKey(childLabel)
//     onSelect(parentKey)
//   }

//   const showUserControlHeading = (item) => item.key === 'User Settings'
//   const showParticipantsHeading = (item) => item.key === 'Itinerary Customers'
//   const showMiscHeading = (item) => item.key === 'Miscellaneous'

//   return (
//     <aside className="w-72 border-r border-gray-200 bg-white pt-4">
     

//       <div className="px-4 mb-3">
//         <div className="text-xs font-semibold tracking-wide text-gray-500">MENU</div>
//       </div>

//       <nav className="px-2 pb-6">
//         {items.map((item, idx) => {
//           // Render Miscellaneous section header
//           if (item.isSectionHeader) {
//             return (
//               <div key={item.key} className="mt-5 mb-3 px-3">
//                 <div className="text-[11px] font-semibold tracking-wider text-gray-500">MISCELLANEOUS</div>
//               </div>
//             )
//           }

//           const activeParent = item.key === activeKey
//           const activeChild = activeChildKey && item.key === activeKey
//           const active = activeParent && !activeChild
//           const open = openGroups.includes(item.key)
//           const hasChildren = Boolean(item.children?.length)

//           if (item.key === 'Dashboard') {
//             return (
//               <div key={item.key} className="mb-2">
//                 <button
//                   type="button"
//                   className="w-full text-left rounded-lg px-3 py-2 text-sm flex items-center gap-3 text-gray-700 hover:bg-gray-50"
//                   onClick={() => onSelect(item.key)}
//                 >
//                   <span className="text-gray-500">{item.icon}</span>
//                   <span>{item.label}</span>
//                 </button>
//               </div>
//             )
//           }

//           return (
//             <div key={item.key} className="mb-1">
//               {showUserControlHeading(item) ? (
//                 <div className="mt-5 mb-3 px-3">
//                   <div className="text-[11px] font-semibold tracking-wider text-gray-500">USER CONTROL</div>
//                 </div>
//               ) : null}

//               {showParticipantsHeading(item) ? (
//                 <div className="mt-5 mb-3 px-3">
//                   <div className="text-[11px] font-semibold tracking-wider text-gray-500">PARTICIPANTS</div>
//                 </div>
//               ) : null}

//               <button
//                 type="button"
//                 className={[
//                   'w-full text-left rounded-lg px-3 py-2 text-sm flex items-center justify-between gap-2',
//                   'hover:bg-gray-50 transition-colors',
//                   active ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700',
//                 ].join(' ')}
//                 onClick={() => {
//                   onSelect(item.key)
//                   setActiveChildKey(null)
//                   if (hasChildren) {
//                     toggleGroup(item.key)
//                   }
//                 }}
//               >
//                 <div className="flex items-center gap-3 min-w-0">
//                   <span className="text-gray-500">{item.icon}</span>
//                   <span className="truncate">{item.label}</span>
//                 </div>

//                 {hasChildren ? (
//                   <span className="text-gray-400">{open ? '▴' : '▾'}</span>
//                 ) : (
//                   <span className="text-gray-300">›</span>
//                 )}
//               </button>

//               {hasChildren && open ? (
//                 <div className="ml-8 mt-1 mb-2 space-y-1">
//                   {item.children.map((child) => (
//                     <button
//                       key={child.label}
//                       type="button"
//                       onClick={() => handleSelectChild(item.key, child.label)}
//                       className={[
//                         'w-full flex items-center justify-between px-3 py-1.5 text-sm rounded-lg transition-colors',
//                         activeChildKey === child.label ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800',
//                       ].join(' ')}
//                     >
//                       <span>{child.label}</span>
//                       {child.badge ? (
//                         <span className="text-xs font-semibold text-teal-600 bg-teal-50 px-2 py-0.5 rounded">
//                           {child.badge}
//                         </span>
//                       ) : null}
//                     </button>
//                   ))}
//                 </div>
//               ) : null}
//             </div>
//           )
//         })}
//       </nav>
//     </aside>
//   )
// }

import { useMemo, useState } from 'react'
import { sidebarItems } from '../data/sidebarItems'

export default function Sidebar({ activeKey, onSelect }) {
const [openGroups, setOpenGroups] = useState([])
const [activeChildKey, setActiveChildKey] = useState(null)

const items = useMemo(() => sidebarItems, [])

const toggleGroup = (key) => {
setOpenGroups((prev) =>
prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
)
}

const handleSelectChild = (parentKey, childLabel) => {
setActiveChildKey(childLabel)
onSelect(parentKey)
}

const showUserControlHeading = (item) => item.key === 'User Settings'
const showParticipantsHeading = (item) => item.key === 'Itinerary Customers'

return ( <aside className="w-72 border-r border-gray-200 bg-white pt-4"> <div className="px-4 mb-3"> <div className="text-xs font-semibold tracking-wide text-gray-500">
MENU </div> </div>


  <nav className="px-2 pb-6">
    {items.map((item) => {
    
      if (item.isSectionHeader) {
        return (
          <div key={item.key} className="mt-5 mb-3 px-3">
            <div className="text-[11px] font-semibold tracking-wider text-gray-500">
              MISCELLANEOUS
            </div>
          </div>
        )
      }

      const activeParent = item.key === activeKey
      const activeChild = activeChildKey && item.key === activeKey
      const active = activeParent && !activeChild
      const open = openGroups.includes(item.key)
      const hasChildren = Boolean(item.children?.length)

      
      if (item.key === 'Dashboard') {
        return (
          <div key={item.key} className="mb-2">
            <button
              type="button"
              className="w-full text-left rounded-lg px-3 py-2 text-sm flex items-center gap-3 text-gray-700 hover:bg-gray-50"
              onClick={() => onSelect(item.key)}
            >
              <i className={`${item.icon} text-gray-500`}></i>
              <span>{item.label}</span>
            </button>
          </div>
        )
      }

      return (
        <div key={item.key} className="mb-1">
        
          {showUserControlHeading(item) && (
            <div className="mt-5 mb-3 px-3">
              <div className="text-[11px] font-semibold tracking-wider text-gray-500">
                USER CONTROL
              </div>
            </div>
          )}

          
          {showParticipantsHeading(item) && (
            <div className="mt-5 mb-3 px-3">
              <div className="text-[11px] font-semibold tracking-wider text-gray-500">
                PARTICIPANTS
              </div>
            </div>
          )}

          <button
            type="button"
            className={[
              'w-full text-left rounded-lg px-3 py-2 text-sm flex items-center justify-between gap-2',
              'hover:bg-gray-50 transition-colors',
              active
                ? 'bg-indigo-50 text-indigo-700 font-medium'
                : 'text-gray-700',
            ].join(' ')}
            onClick={() => {
              onSelect(item.key)
              setActiveChildKey(null)
              if (hasChildren) toggleGroup(item.key)
            }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <i className={`${item.icon} text-gray-500`}></i>
              <span className="truncate">{item.label}</span>
            </div>

            {hasChildren ? (
              <span className="text-gray-400">{open ? '▴' : '▾'}</span>
            ) : (
              <span className="text-gray-300">›</span>
            )}
          </button>

         
          {hasChildren && open && (
            <div className="ml-8 mt-1 mb-2 space-y-1">
              {item.children.map((child) => (
                <button
                  key={child.label}
                  type="button"
                  onClick={() =>
                    handleSelectChild(item.key, child.label)
                  }
                  className={[
                    'w-full flex items-center justify-between px-3 py-1.5 text-sm rounded-lg transition-colors',
                    activeChildKey === child.label
                      ? 'bg-indigo-50 text-indigo-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800',
                  ].join(' ')}
                >
                  <span>{child.label}</span>

                  {child.badge && (
                    <span className="text-xs font-semibold text-teal-600 bg-teal-50 px-2 py-0.5 rounded">
                      {child.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      )
    })}
  </nav>
</aside>

)
}
