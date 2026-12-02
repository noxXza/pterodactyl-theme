import React from 'react';
import { Route } from 'react-router';
import { CSSTransition, SwitchTransition } from 'react-transition-group';
import styled from 'styled-components/macro';
import tw from 'twin.macro';

const StyledSwitchTransition = styled(SwitchTransition)`
    ${tw`relative`};

    & section {
        ${tw`absolute w-full top-0 left-0`};
    }
`;

const TransitionRouter: React.FC = ({ children }) => {
    return (
        <Route
            render={({ location }) => (
                <StyledSwitchTransition>
                    <CSSTransition
                        timeout={{ enter: 320, exit: 120 }}
                        classNames={'slide-fade'}
                        key={location.pathname + location.search}
                        in
                        appear
                        unmountOnExit
                    >
                        <section>{children}</section>
                    </CSSTransition>
                </StyledSwitchTransition>
            )}
        />
    );
};

export default TransitionRouter;
