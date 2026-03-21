import React, {useLayoutEffect, useRef, useEffect} from 'react'
import useWindowStore from '../store/window';
import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import Draggable from 'gsap/Draggable';

const WindowWrapper = (Component, windowKey) => {
    const Wrapped = (props) => {
        const {windows, focusWindow} = useWindowStore();
        const {isOpen, zIndex, isMaximized, isFullMinimized} = windows[windowKey];
        const ref = useRef(null);
        const previousPositionRef = useRef(null);
        const draggableInstanceRef = useRef(null);


        useEffect(() => {
            const el = ref.current;

            if (! el) 
                return;
            


            if (isMaximized) { // Save current transform values before maximizing
                const computedStyle = window.getComputedStyle(el);
                const transform = computedStyle.transform;
                const rect = el.getBoundingClientRect();

                // Parse transform matrix to get x, y values
                let x = 0,
                    y = 0;
                if (transform && transform !== 'none') {
                    const matrix = transform.match(/matrix\(([^)]+)\)/);
                    if (matrix) {
                        const values = matrix[1].split(',');
                        x = parseFloat(values[4]) || 0;
                        y = parseFloat(values[5]) || 0;
                    }
                }

                previousPositionRef.current = {
                    x,
                    y,
                    rect
                };

                // Disable dragging when maximized
                if (draggableInstanceRef.current) {
                    draggableInstanceRef.current.disable();
                }

                // Reset transform and position at top-left corner
                el.style.transform = 'translate(0, 0)';
                el.style.top = '0';
                el.style.left = '0';
            } else if (previousPositionRef.current) { // Re-enable dragging when restored
                if (draggableInstanceRef.current) {
                    draggableInstanceRef.current.enable();
                }

                // Restore previous position
                const {x, y} = previousPositionRef.current;

                // Remove fixed top/left positioning
                el.style.top = '';
                el.style.left = '';
                el.style.transform = `translate(${x}px, ${y}px)`;
            }
            el.style.transition = 'transform 0.3s ease-in-out, top 0.3s ease-in-out, left 0.3s ease-in-out';

            setTimeout(() => {
                el.style.transition = '';
            }, 300);

        }, [isMaximized]);

        useGSAP(() => {
            const el = ref.current;

            if (! el || !isOpen) 
                return;
            


            el.style.display = 'block';

            gsap.fromTo(el, {
                opacity: 0,
                scale: 0.8,
                y: 40
            }, {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.4,
                ease: "power3.out"
            })
        }, [isOpen]);

        useGSAP(() => {
            const el = ref.current;

            if (! el) 
                return;
            


            if (isFullMinimized) {
                const computedStyle = window.getComputedStyle(el);
                const transform = computedStyle.transform;
                const rect = el.getBoundingClientRect();
                const dockIcon = document.getElementById(`${windowKey}-dock`);

                // Parse transform matrix to get x, y values
                let x = 0,
                    y = 0;
                if (transform && transform !== 'none') {
                    const matrix = transform.match(/matrix\(([^)]+)\)/);
                    if (matrix) {
                        const values = matrix[1].split(',');
                        x = parseFloat(values[4]) || 0;
                        y = parseFloat(values[5]) || 0;
                    }
                }

                previousPositionRef.current = {
                    x,
                    y,
                    rect
                };

                let targetX;
                let targetY;

                // Target dock icon position
                // Target position (center → center)
                if (dockIcon) {
                    // 🎯 Animate to dock
                    const dockIconRect = dockIcon.getBoundingClientRect();
                
                    targetX =
                      dockIconRect.left + dockIconRect.width / 2 -
                      (rect.left + rect.width / 2) + x;
                
                    targetY =
                      dockIconRect.top + dockIconRect.height / 2 -
                      (-40 + rect.top + rect.height / 2) + y;
                  } else {
                    // 🎯 Fallback → animate to center of screen
                    const bottomCenterX = window.innerWidth / 2;
                    const bottomCenterY = window.innerHeight - 60; // 60px from bottom (adjust)
                    
                    targetX =
                      bottomCenterX - (rect.left + rect.width / 2) + x;
                    
                    targetY =
                      bottomCenterY - (rect.top + rect.height / 2) + y;
                    
                  }
                

                gsap.to(el, {
                    x: targetX,
                    y: targetY,
                    scale: 0.1,
                    opacity: 0,
                    duration: 0.45,
                    ease: "power3.in",
                    transformOrigin: "center center"
                });
            } else if (previousPositionRef.current) { // Restore previous position
                const x = previousPositionRef.current.x;
                const y = previousPositionRef.current.y;

                gsap.to(el, {
                    opacity: 1,
                    scale: 1,
                    x: x,
                    y: y,
                    duration: 0.4,
                    ease: "power2.out"
                })
            }

        }, [isFullMinimized]);


        // Draggable
        useGSAP(() => {
            const el = ref.current;

            if (! el) 
                return;
            
        
            const [instance] = Draggable.create(el, {
                onPress: () => focusWindow(windowKey),
                bounds: {
                    top: -10,
                    left: -100,
                    width: window.innerWidth + 200,
                    height: window.innerHeight + 200
                },
                trigger: `.${windowKey}-header`,
                dragClickables: false
            })


            draggableInstanceRef.current = instance;

            return() => instance.kill();
        }, []);

        useLayoutEffect(() => {
            const el = ref.current;
            if (! el) 
                return;
            

            el.style.display = isOpen ? 'block' : 'none';
        }, [isOpen]);

        return <section onClick={
                () => focusWindow(windowKey)
            }
            id={windowKey}
            ref={ref}
            style={
                {zIndex}
            }
            className={
                `absolute 
                ${
                    isMaximized && 'w-full h-full'
                }`
        }>
            <Component {...props}/>
        </section>
    } 
    Wrapped.displayName = `WindowWrapper(${
        Component.displayName || Component.name || 'Component'
    })`;

    return Wrapped
}

export default WindowWrapper;
