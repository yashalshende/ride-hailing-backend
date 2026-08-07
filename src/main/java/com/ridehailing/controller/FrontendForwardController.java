package com.ridehailing.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class FrontendForwardController {

    @GetMapping({"/", "/login", "/register/rider", "/register/driver", "/rider", "/driver", "/admin"})
    public String forwardApp() {
        return "forward:/index.html";
    }
}
