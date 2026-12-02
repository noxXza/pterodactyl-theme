import styled from 'styled-components/macro';
import tw from 'twin.macro';

export default styled.div<{ $hoverable?: boolean }>`
    ${tw`flex rounded no-underline text-neutral-200 items-center bg-neutral-700 p-4 border border-transparent transition-colors duration-150 overflow-hidden`};

    transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms, box-shadow 260ms;
    animation: nebula-rise 420ms cubic-bezier(0.22, 1, 0.36, 1) backwards;

    ${Array.from({ length: 10 }, (_, i) => `&:nth-child(${i + 1}) { animation-delay: ${i * 45}ms; }`).join('\n')}

    ${(props) =>
        props.$hoverable !== false &&
        `
        &:hover {
            border-color: #6d5bb0;
            transform: translate3d(0, -2px, 0);
            box-shadow: 0 10px 28px -14px rgba(139, 92, 246, 0.5);
        }
    `};

    & .icon {
        ${tw`rounded-full w-16 flex items-center justify-center bg-neutral-500 p-3`};
    }
`;
